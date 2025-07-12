'use server';
/**
 * @fileOverview A flow for fetching details of a specific Jira ticket.
 *
 * - getTicketDetails - A function that handles fetching ticket details.
 * - GetTicketDetailsInput - The input type for the getTicketDetails function.
 * - GetTicketDetailsOutput - The return type for the getTicketDetails function.
 */

import { ai } from '@/ai/genkit';
import { getTicketDetails as getTicketDetailsService } from '@/services/jira';
import { z } from 'zod';

const GetTicketDetailsInputSchema = z.object({
  issueKey: z.string().describe('The key of the Jira issue, e.g., "PROJ-123".'),
  jiraUrl: z.string().describe('The base URL of the Jira instance.'),
  jiraEmail: z.string().describe('The email for Jira authentication.'),
  jiraApiToken: z.string().describe('The API token for Jira authentication.'),
});
export type GetTicketDetailsInput = z.infer<typeof GetTicketDetailsInputSchema>;

const GetTicketDetailsOutputSchema = z.object({
  key: z.string(),
  summary: z.string(),
  status: z.string(),
  assignee: z.string().nullable(),
  reporter: z.string(),
  description: z.string().nullable(),
  url: z.string(),
});
export type GetTicketDetailsOutput = z.infer<typeof GetTicketDetailsOutputSchema>;

export async function getTicketDetails(
  input: GetTicketDetailsInput
): Promise<GetTicketDetailsOutput> {
  return getTicketDetailsFlow(input);
}

const getTicketDetailsTool = ai.defineTool(
  {
    name: 'getTicketDetailsTool',
    description: 'Fetches details for a specific Jira ticket using its issue key.',
    inputSchema: GetTicketDetailsInputSchema,
    outputSchema: z.any(),
  },
  async (input) => {
    return await getTicketDetailsService(input);
  }
);

const getTicketDetailsFlow = ai.defineFlow(
  {
    name: 'getTicketDetailsFlow',
    inputSchema: GetTicketDetailsInputSchema,
    outputSchema: GetTicketDetailsOutputSchema,
  },
  async (input) => {
    const rawDetails = await getTicketDetailsTool(input);

    const description = rawDetails.fields.description?.content?.map((p: any) => 
      p.content?.map((c: any) => c.text).join('')
    ).join('\n\n') || 'No description provided.';


    return {
      key: rawDetails.key,
      summary: rawDetails.fields.summary,
      status: rawDetails.fields.status.name,
      assignee: rawDetails.fields.assignee?.displayName || 'Unassigned',
      reporter: rawDetails.fields.reporter.displayName,
      description: description,
      url: `${input.jiraUrl}/browse/${rawDetails.key}`,
    };
  }
);
