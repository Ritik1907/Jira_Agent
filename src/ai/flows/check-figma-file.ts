'use server';

/**
 * @fileOverview A flow to check for Figma file updates and create a Jira ticket if changes are found.
 * 
 * - checkFigmaAndCreateTicket - Checks for updates and creates a ticket in one step.
 * - FigmaCheckAndCreateOutput - The return type for the checkFigmaAndCreateTicket function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import * as fs from 'fs/promises';
import * as path from 'path';
import credentials from '@/lib/figma-jira-credentials.json';
import { FormData } from 'undici';

// Define schema for the check and create output
const FigmaCheckAndCreateOutputSchema = z.object({
  ticketCreated: z.boolean().describe('Whether a Jira ticket was created.'),
  ticketKey: z.string().optional().describe('The key of the created Jira ticket.'),
  ticketUrl: z.string().optional().describe('The URL of the created Jira ticket.'),
  message: z.string().describe('A message indicating the result of the operation.'),
});
export type FigmaCheckAndCreateOutput = z.infer<typeof FigmaCheckAndCreateOutputSchema>;

// Input for the description generation prompt
const GenerateDescriptionInputSchema = z.object({
    fileName: z.string(),
    designer: z.string(),
    changeSummary: z.string(),
    figmaLink: z.string(),
});

// Prompt to generate the formal description
const descriptionPrompt = ai.definePrompt({
    name: 'generateFigmaUpdateDescription',
    input: { schema: GenerateDescriptionInputSchema },
    prompt: `A new design update was made to the '{{fileName}}' file by {{designer}}. {{changeSummary}}. You can view the updated design here: {{figmaLink}}`,
});


const statusFilePath = path.join(process.cwd(), 'src', 'lib', 'figma-status.json');

async function getStoredTimestamp(): Promise<string> {
  try {
    const data = await fs.readFile(statusFilePath, 'utf8');
    const json = JSON.parse(data);
    return json.last_checked || new Date(0).toISOString();
  } catch (error) {
    // If the file doesn't exist or is invalid, start from a very old date.
    return new Date(0).toISOString();
  }
}

async function updateStoredTimestamp(timestamp: string): Promise<void> {
  const data = JSON.stringify({ last_checked: timestamp }, null, 2);
  await fs.writeFile(statusFilePath, data, 'utf8');
}

// Combined flow to check for updates and create a ticket
const checkFigmaAndCreateTicketFlow = ai.defineFlow(
  {
    name: 'checkFigmaAndCreateTicketFlow',
    outputSchema: FigmaCheckAndCreateOutputSchema,
  },
  async () => {
    // Part 1: Check for Figma File Update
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
        ticketCreated: false,
        message: 'Figma file is up to date. No ticket created.',
      };
    }
    
    const firstPageNodeId = figmaData.document.children[0]?.id;

    // Part 1.5: Get latest version details for a better description
    const figmaVersionsUrl = `https://api.figma.com/v1/files/${FIGMA_FILE_KEY}/versions`;
    const figmaVersionsResponse = await fetch(figmaVersionsUrl, { headers: figmaHeaders });
    
    let designer = 'N/A';
    let changeSummary = 'The file was updated.';

    if (figmaVersionsResponse.ok) {
        const versionsData = await figmaVersionsResponse.json();
        if (versionsData.versions && versionsData.versions.length > 0) {
            const latestVersion = versionsData.versions[0];
            designer = latestVersion.user?.handle || 'N/A';
            changeSummary = latestVersion.description || 'No description provided for the update.';
        }
    }


    // Part 2: Generate Jira Ticket Details with AI
    const figmaLink = `https://www.figma.com/file/${FIGMA_FILE_KEY}`;
    
    const { text: description } = await descriptionPrompt({
        fileName,
        designer,
        changeSummary,
        figmaLink
    });

    const ticketSummary = `Figma File Updated: ${fileName}`;

    // Part 3: Create Jira Ticket
    const { JIRA_PROJECT_KEY, JIRA_URL, JIRA_EMAIL, JIRA_API_TOKEN } = credentials;
    if (!JIRA_PROJECT_KEY || !JIRA_URL || !JIRA_EMAIL || !JIRA_API_TOKEN) {
        throw new Error(`Missing required Jira credentials in figma-jira-credentials.json.`);
    }

    const jiraApiUrl = `${JIRA_URL}/rest/api/3/issue`;
    const jiraAuth = `Basic ${Buffer.from(`${JIRA_EMAIL}:${JIRA_API_TOKEN}`).toString('base64')}`;
    const jiraHeaders = { 'Authorization': jiraAuth };

    const ticketBody = {
      fields: {
        project: { key: JIRA_PROJECT_KEY },
        summary: ticketSummary,
        description: {
          type: 'doc',
          version: 1,
          content: [
            {
              type: 'paragraph',
              content: [
                {
                  type: 'text',
                  text: description,
                },
              ],
            },
          ],
        },
        issuetype: { name: 'Task' },
      },
    };

    const jiraResponse = await fetch(jiraApiUrl, {
      method: 'POST',
      headers: { ...jiraHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify(ticketBody),
    });

    if (!jiraResponse.ok) {
      const errorText = await jiraResponse.text();
      throw new Error(`Jira API request failed: ${jiraResponse.statusText}. Details: ${errorText}`);
    }

    const jiraData = await jiraResponse.json();
    const ticketKey = jiraData.key;
    const ticketUrl = `${JIRA_URL}/browse/${ticketKey}`;

    // Part 3.5: Attach Figma image to the ticket
    if (firstPageNodeId) {
      const figmaImageUrl = `https://api.figma.com/v1/images/${FIGMA_FILE_KEY}?ids=${firstPageNodeId}&format=png&scale=2`;
      const figmaImageResponse = await fetch(figmaImageUrl, { headers: figmaHeaders });
      const imageJson = await figmaImageResponse.json();
      const previewUrl = imageJson.images?.[firstPageNodeId];

      if (previewUrl) {
        const imageFetchResponse = await fetch(previewUrl);
        const imageBlob = await imageFetchResponse.blob();
        
        const jiraAttachmentUrl = `${JIRA_URL}/rest/api/3/issue/${ticketKey}/attachments`;
        const formData = new FormData();
        formData.append('file', imageBlob, `${fileName}-preview.png`);

        await fetch(jiraAttachmentUrl, {
          method: 'POST',
          headers: { ...jiraHeaders, 'X-Atlassian-Token': 'no-check' },
          body: formData,
        });
      }
    }

    // Part 4: Update timestamp only after successful ticket creation
    await updateStoredTimestamp(lastModified);

    return {
      ticketCreated: true,
      ticketKey: ticketKey,
      ticketUrl: ticketUrl,
      message: `Jira ticket ${ticketKey} created for Figma file update.`,
    };
  }
);


// Exported function to run the whole process
export async function checkFigmaAndCreateTicket(): Promise<FigmaCheckAndCreateOutput> {
  return checkFigmaAndCreateTicketFlow();
}
