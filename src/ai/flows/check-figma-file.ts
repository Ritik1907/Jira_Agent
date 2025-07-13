
'use server';
/**
 * @fileOverview A flow to check for Figma file updates and create a Jira ticket.
 * 
 * - checkFigmaFile - Checks for Figma file updates and creates a Jira ticket if necessary.
 * - FigmaCheckInput - The input type for the checkFigmaFile function.
 * - FigmaCheckOutput - The return type for the checkFigmaFile function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import * as fs from 'fs/promises';
import * as path from 'path';

// Define schema for the input
const FigmaCheckInputSchema = z.object({
  jiraEmail: z.string().describe('The email for Jira authentication.'),
  jiraApiToken: z.string().describe('The API token for Jira authentication.'),
});
export type FigmaCheckInput = z.infer<typeof FigmaCheckInputSchema>;


// Define schema for the output
const FigmaCheckOutputSchema = z.object({
  message: z.string().describe('A message indicating the result of the check.'),
  ticketCreated: z.boolean().describe('Whether a Jira ticket was created.'),
  ticketKey: z.string().optional().describe('The key of the created Jira ticket.'),
});
export type FigmaCheckOutput = z.infer<typeof FigmaCheckOutputSchema>;

// The file to store the last checked timestamp
const statusFilePath = path.join(process.cwd(), 'src', 'lib', 'figma-status.json');

async function getStoredTimestamp(): Promise<string> {
  try {
    const data = await fs.readFile(statusFilePath, 'utf8');
    const json = JSON.parse(data);
    return json.last_checked || new Date(0).toISOString();
  } catch (error) {
    // If file doesn't exist or is invalid, start from epoch
    return new Date(0).toISOString();
  }
}

async function updateStoredTimestamp(timestamp: string): Promise<void> {
  const data = JSON.stringify({ last_checked: timestamp }, null, 2);
  await fs.writeFile(statusFilePath, data, 'utf8');
}


// Exported function that the frontend will call
export async function checkFigmaFile(input: FigmaCheckInput): Promise<FigmaCheckOutput> {
  return checkFigmaFileFlow(input);
}

// The Genkit Flow
const checkFigmaFileFlow = ai.defineFlow(
  {
    name: 'checkFigmaFileFlow',
    inputSchema: FigmaCheckInputSchema,
    outputSchema: FigmaCheckOutputSchema,
  },
  async ({ jiraEmail, jiraApiToken }) => {
    // Get secrets from environment variables
    const figmaApiKey = process.env.FIGMA_API_KEY;
    const figmaFileKey = process.env.FIGMA_FILE_KEY;
    const jiraProjectKey = process.env.JIRA_PROJECT_KEY;
    const jiraUrl = 'https://rittest.atlassian.net';


    if (!figmaApiKey || !figmaFileKey || !jiraProjectKey || !jiraEmail || !jiraApiToken) {
      const missing = [
        !figmaApiKey && 'FIGMA_API_KEY',
        !figmaFileKey && 'FIGMA_FILE_KEY',
        !jiraProjectKey && 'JIRA_PROJECT_KEY',
        !jiraEmail && 'JIRA_EMAIL (from client)',
        !jiraApiToken && 'JIRA_API_TOKEN (from client)'
      ].filter(Boolean).join(', ');
      throw new Error(`Missing required environment variables or credentials for Figma/Jira integration: ${missing}`);
    }

    // 1. Fetch Figma file metadata
    const figmaApiUrl = `https://api.figma.com/v1/files/${figmaFileKey}`;
    const figmaResponse = await fetch(figmaApiUrl, {
      headers: { 'X-Figma-Token': figmaApiKey },
    });

    if (!figmaResponse.ok) {
      throw new Error(`Figma API request failed: ${figmaResponse.statusText}`);
    }
    const figmaData = await figmaResponse.json();
    const lastModified = figmaData.lastModified;
    const fileName = figmaData.name;

    // 2. Compare timestamps
    const storedTimestamp = await getStoredTimestamp();
    if (new Date(lastModified) <= new Date(storedTimestamp)) {
      return {
        message: 'Figma file is up to date. No new ticket created.',
        ticketCreated: false,
      };
    }

    // 3. Create Jira ticket
    const jiraApiUrl = `${jiraUrl}/rest/api/3/issue`;
    const jiraAuth = `Basic ${Buffer.from(`${jiraEmail}:${jiraApiToken}`).toString('base64')}`;

    const ticketBody = {
      fields: {
        project: { key: jiraProjectKey },
        summary: `Figma File Updated: ${fileName}`,
        description: {
            type: "doc",
            version: 1,
            content: [
                {
                    type: "paragraph",
                    content: [
                        {
                            type: "text",
                            text: `The Figma file "${fileName}" has been updated. Please review the changes.`
                        },
                        {
                            type: "hardBreak"
                        },
                        {
                            type: "text",
                            text: `File URL: https://www.figma.com/file/${figmaFileKey}`
                        }
                    ]
                }
            ]
        },
        issuetype: { name: 'Task' },
      },
    };

    const jiraResponse = await fetch(jiraApiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': jiraAuth,
      },
      body: JSON.stringify(ticketBody),
    });

    if (!jiraResponse.ok) {
      const errorText = await jiraResponse.text();
      throw new Error(`Jira API request failed: ${jiraResponse.statusText}. Details: ${errorText}`);
    }
    const jiraData = await jiraResponse.json();
    const ticketKey = jiraData.key;

    // 4. Update stored timestamp
    await updateStoredTimestamp(lastModified);

    return {
      message: `Jira ticket ${ticketKey} created successfully for updated Figma file.`,
      ticketCreated: true,
      ticketKey: ticketKey,
    };
  }
);
