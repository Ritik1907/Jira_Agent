
'use server';
/**
 * @fileOverview A flow to add a comment to a Jira issue.
 *
 * - addCommentToJiraIssue - Handles adding a comment.
 * - AddCommentToJiraIssueInput - The input type for the function.
 * - AddCommentToJiraIssueOutput - The return type for the function.
 */

import { z } from 'zod';
import { ai } from '@/ai/genkit';
import { addJiraComment } from '@/lib/actions';

const AddCommentToJiraIssueInputSchema = z.object({
  issueKey: z.string().describe('The key of the Jira issue (e.g., "PROJ-123").'),
  commentBody: z.string().describe('The content of the comment to add.'),
  jiraUrl: z.string(),
  jiraEmail: z.string(),
  jiraApiToken: z.string(),
});
export type AddCommentToJiraIssueInput = z.infer<typeof AddCommentToJiraIssueInputSchema>;

const AddCommentToJiraIssueOutputSchema = z.object({
  success: z.boolean(),
  message: z.string(),
});
export type AddCommentToJiraIssueOutput = z.infer<typeof AddCommentToJiraIssueOutputSchema>;

export async function addCommentToJiraIssue(input: AddCommentToJiraIssueInput): Promise<AddCommentToJiraIssueOutput> {
    return addCommentToJiraIssueFlow(input);
}

const addCommentToJiraIssueFlow = ai.defineFlow(
  {
    name: 'addCommentToJiraIssueFlow',
    inputSchema: AddCommentToJiraIssueInputSchema,
    outputSchema: AddCommentToJiraIssueOutputSchema,
  },
  async (input) => {
    const result = await addJiraComment(input);
    if (result.success) {
      return {
        success: true,
        message: `Successfully added comment to ${input.issueKey}.`,
      };
    } else {
      return {
        success: false,
        message: `Failed to add comment to ${input.issueKey}: ${result.error}`,
      };
    }
  }
);

