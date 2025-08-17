
'use server';

/**
 * @fileOverview A flow to fetch all unique assignees from a Jira project.
 *
 * - getJiraAssignees - Fetches and returns a list of unique assignees.
 * - GetJiraAssigneesInput - The input type for the function.
 * - GetJiraAssigneesOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { searchJira } from '@/lib/actions';
import type { JiraAssignee } from '@/lib/types';

// Schemas
export const GetJiraAssigneesInputSchema = z.object({
  jiraProjectKey: z.string().describe("The Jira project key to fetch users from (e.g., 'PHOENIX')."),
  jiraUrl: z.string(),
  jiraEmail: z.string(),
  jiraApiToken: z.string(),
});
export type GetJiraAssigneesInput = z.infer<typeof GetJiraAssigneesInputSchema>;

const GetJiraAssigneesOutputSchema = z.object({
  assignees: z.array(z.object({
    accountId: z.string(),
    displayName: z.string(),
    avatarUrls: z.record(z.string()),
  })).describe('A list of unique assignees in the project.'),
  error: z.string().optional(),
});
export type GetJiraAssigneesOutput = z.infer<typeof GetJiraAssigneesOutputSchema>;


const getJiraAssigneesFlow = ai.defineFlow(
  {
    name: 'getJiraAssigneesFlow',
    inputSchema: GetJiraAssigneesInputSchema,
    outputSchema: GetJiraAssigneesOutputSchema,
  },
  async ({ jiraProjectKey, jiraUrl, jiraEmail, jiraApiToken }) => {
    
    if (!jiraUrl || !jiraEmail || !jiraApiToken || !jiraProjectKey) {
        return { assignees: [], error: 'Jira configuration is missing.' };
    }

    const searchResult = await searchJira({
      jql: `project = "${jiraProjectKey}" AND assignee is not EMPTY`,
      jiraUrl,
      jiraEmail,
      jiraApiToken,
    });
    
    if ('error' in searchResult) {
      return { assignees: [], error: searchResult.error };
    }
    
    const assigneeMap = new Map<string, JiraAssignee>();
    searchResult.forEach(issue => {
      if (issue.assignee && issue.assignee.accountId) {
        assigneeMap.set(issue.assignee.accountId, issue.assignee);
      }
    });
    
    const uniqueAssignees = Array.from(assigneeMap.values());
    
    return { assignees: uniqueAssignees };
  }
);


export async function getJiraAssignees(input: GetJiraAssigneesInput): Promise<GetJiraAssigneesOutput> {
  return getJiraAssigneesFlow(input);
}
