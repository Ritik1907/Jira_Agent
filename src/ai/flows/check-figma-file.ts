
'use server';
/**
 * @fileOverview A flow to check for Figma file updates and create a Jira ticket.
 * 
 * - checkFigmaFile - Checks for Figma file updates.
 * - createFigmaUpdateTicket - Creates a Jira ticket for a Figma file update.
 * - FigmaCheckOutput - The return type for the checkFigmaFile function.
 * - CreateTicketOutput - The return type for the createFigmaUpdateTicket function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import * as fs from 'fs/promises';
import * as path from 'path';
import credentials from '@/lib/figma-jira-credentials.json';

// Define schema for the check output
const FigmaCheckOutputSchema = z.object({
  updateDetected: z.boolean().describe('Whether an update was detected.'),
  message: z.string().describe('A message indicating the result of the check.'),
  fileName: z.string().optional().describe('The name of the Figma file.'),
  lastModified: z.string().optional().describe('The last modified timestamp of the file.'),
  imageUrl: z.string().optional().describe('URL of the rendered figma page image.'),
});
export type FigmaCheckOutput = z.infer<typeof FigmaCheckOutputSchema>;

// Define schema for the ticket creation output
const CreateTicketOutputSchema = z.object({
  ticketCreated: z.boolean().describe('Whether a Jira ticket was created.'),
  ticketKey: z.string().optional().describe('The key of the created Jira ticket.'),
  message: z.string().describe('A message indicating the result of the creation.'),
});
export type CreateTicketOutput = z.infer<typeof CreateTicketOutputSchema>;

const statusFilePath = path.join(process.cwd(), 'src', 'lib', 'figma-status.json');

async function getStoredTimestamp(): Promise<string> {
  try {
    const data = await fs.readFile(statusFilePath, 'utf8');
    const json = JSON.parse(data);
    return json.last_checked || new Date(0).toISOString();
  } catch (error) {
    return new Date(0).toISOString();
  }
}

async function updateStoredTimestamp(timestamp: string): Promise<void> {
  const data = JSON.stringify({ last_checked: timestamp }, null, 2);
  await fs.writeFile(statusFilePath, data, 'utf8');
}

// Exported function to check for updates
export async function checkFigmaFile(): Promise<FigmaCheckOutput> {
  return checkFigmaFileFlow();
}

// Exported function to create the ticket
export async function createFigmaUpdateTicket(fileName: string, lastModified: string): Promise<CreateTicketOutput> {
    return createFigmaTicketFlow({ fileName, lastModified });
}


// Flow to check for file updates
const checkFigmaFileFlow = ai.defineFlow(
  {
    name: 'checkFigmaFileFlow',
    outputSchema: FigmaCheckOutputSchema,
  },
  async () => {
    const { FIGMA_API_KEY, FIGMA_FILE_KEY } = credentials;

    if (!FIGMA_API_KEY || !FIGMA_FILE_KEY) {
      throw new Error(`Missing Figma credentials in figma-jira-credentials.json`);
    }
    const figmaHeaders = { 'X-Figma-Token': FIGMA_API_KEY };

    const figmaFileUrl = `https://api.figma.com/v1/files/${FIGMA_FILE_KEY}`;
    const figmaFileResponse = await fetch(figmaFileUrl, { headers: figmaHeaders });

    if (!figmaFileResponse.ok) {
      throw new Error(`Figma file API request failed: ${figmaFileResponse.statusText}`);
    }
    const figmaData = await figmaFileResponse.json();
    const lastModified = figmaData.lastModified;
    const fileName = figmaData.name;

    const storedTimestamp = await getStoredTimestamp();
    if (new Date(lastModified) <= new Date(storedTimestamp)) {
      return {
        updateDetected: false,
        message: 'Figma file is up to date. No new ticket needed.',
      };
    }

    // Get image render of the first canvas
    let imageUrl: string | undefined;
    const firstCanvasId = figmaData.document?.children?.[0]?.id;
    if (firstCanvasId) {
        const figmaImageUrl = `https://api.figma.com/v1/images/${FIGMA_FILE_KEY}?ids=${firstCanvasId}&format=png&scale=0.5`;
        const figmaImageResponse = await fetch(figmaImageUrl, { headers: figmaHeaders });
        if(figmaImageResponse.ok) {
            const imageData = await figmaImageResponse.json();
            imageUrl = imageData.images?.[firstCanvasId];
        }
    }


    return {
      updateDetected: true,
      message: `Figma file "${fileName}" has been updated.`,
      fileName,
      lastModified,
      imageUrl,
    };
  }
);


// Flow to create the Jira ticket
const createFigmaTicketFlow = ai.defineFlow(
  {
    name: 'createFigmaTicketFlow',
    inputSchema: z.object({
        fileName: z.string(),
        lastModified: z.string(),
    }),
    outputSchema: CreateTicketOutputSchema,
  },
  async ({ fileName, lastModified }) => {
    const { JIRA_PROJECT_KEY, JIRA_URL, JIRA_EMAIL, JIRA_API_TOKEN, FIGMA_FILE_KEY } = credentials;

    if (!JIRA_PROJECT_KEY || !JIRA_URL || !JIRA_EMAIL || !JIRA_API_TOKEN || !FIGMA_FILE_KEY) {
      const missing = [
        !JIRA_PROJECT_KEY && 'JIRA_PROJECT_KEY',
        !JIRA_URL && 'JIRA_URL',
        !JIRA_EMAIL && 'JIRA_EMAIL',
        !JIRA_API_TOKEN && 'JIRA_API_TOKEN',
        !FIGMA_FILE_KEY && 'FIGMA_FILE_KEY',
      ].filter(Boolean).join(', ');
      throw new Error(`Missing required credentials in figma-jira-credentials.json: ${missing}.`);
    }

    const jiraApiUrl = `${JIRA_URL}/rest/api/3/issue`;
    const jiraAuth = `Basic ${Buffer.from(`${JIRA_EMAIL}:${JIRA_API_TOKEN}`).toString('base64')}`;

    const ticketBody = {
      fields: {
        project: { key: JIRA_PROJECT_KEY },
        summary: `Figma File Updated: ${fileName}`,
        description: {
          type: "doc",
          version: 1,
          content: [
            {
              type: "paragraph",
              content: [
                { type: "text", text: `The Figma file "${fileName}" has been updated. Please review the changes.` },
                { type: "hardBreak" },
                { type: "text", text: `File URL: https://www.figma.com/file/${FIGMA_FILE_KEY}` }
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

    await updateStoredTimestamp(lastModified);

    return {
      ticketCreated: true,
      ticketKey: ticketKey,
      message: `Jira ticket ${ticketKey} created successfully.`,
    };
  }
);
