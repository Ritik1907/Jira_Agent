
'use server';

/**
 * @fileOverview An AI flow to process a user's daily standup update.
 *
 * - processStandupUpdate - Extracts structured updates and blockers from a transcript.
 * - ProcessStandupUpdateInput - The input type for the flow.
 * - ProcessStandupUpdateOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { getJiraAssignees } from './get-jira-assignees';
import type { GetJiraAssigneesInput } from './get-jira-assignees';


// Schemas
const ProcessStandupUpdateInputSchema = z.object({
  participantName: z.string().describe('The name of the person giving the update.'),
  updateText: z.string().describe("The user's spoken standup update."),
  // Add Jira credentials to the input so we can use them in the tool
  jiraProjectKey: z.string(),
  jiraUrl: z.string(),
  jiraEmail: z.string(),
  jiraApiToken: z.string(),
});
export type ProcessStandupUpdateInput = z.infer<typeof ProcessStandupUpdateInputSchema>;

const ProcessStandupUpdateOutputSchema = z.object({
  participantName: z.string(),
  update: z.string().describe("A summary of what the user worked on and plans to work on."),
  blocker: z.string().describe("Any blockers the user mentioned. Should be 'None' if no blockers are mentioned."),
  mentionedKeys: z.array(z.string()).optional().describe('A list of any Jira issue keys (e.g., "PROJ-123") mentioned in the transcript.'),
});
export type ProcessStandupUpdateOutput = z.infer<typeof ProcessStandupUpdateOutputSchema>;

// This schema is defined here to avoid exporting it from a "use server" file.
const GetJiraAssigneesInputSchema = z.object({
  jiraProjectKey: z.string().describe("The Jira project key to fetch users from (e.g., 'PHOENIX')."),
  jiraUrl: z.string(),
  jiraEmail: z.string(),
  jiraApiToken: z.string(),
});

// Tool to get a list of assignees to provide context to the LLM
const getJiraAssigneesTool = ai.defineTool(
    {
        name: 'getJiraProjectAssignees',
        description: 'Gets a list of all unique user display names who are assigned to tickets in a given Jira project.',
        inputSchema: GetJiraAssigneesInputSchema,
        outputSchema: z.object({
            assigneeNames: z.array(z.string()),
        }),
    },
    async (input) => {
        const result = await getJiraAssignees(input);
        if (result.error || result.assignees.length === 0) {
            return { assigneeNames: ['No assignees found in this project.'] };
        }
        return { assigneeNames: result.assignees.map(a => a.displayName) };
    }
);


const standupSummaryPrompt = ai.definePrompt({
    name: 'standupSummaryPrompt',
    tools: [getJiraAssigneesTool],
    input: { schema: z.object({ updateText: z.string(), jiraProjectKey: z.string(), jiraUrl: z.string(), jiraEmail: z.string(), jiraApiToken: z.string() }) },
    output: { schema: z.object({
        update: z.string(),
        blocker: z.string(),
        mentionedKeys: z.array(z.string()).optional(),
    })},
    prompt: `You are an expert at summarizing daily standup meetings and identifying Jira tickets.
    Analyze the following transcript from a team member.

    Transcript:
    "{{{updateText}}}"

    **Your Task:**
    1.  First, use the 'getJiraProjectAssignees' tool to get a list of all team members in the project. This will help you identify when a user mentions a ticket assigned to a person. If the tool returns no assignees, proceed with the summary anyway.
    2.  Create a concise summary of their update (what they did, what they are doing).
    3.  Identify any blockers or impediments they mentioned. If they don't mention any, explicitly state 'None'.
    4.  Extract any Jira issue keys. A Jira key is typically one or more uppercase letters, a hyphen, and a number (e.g., PHOENIX-123, SCRUM-5).
    5.  **Crucially, if the user mentions a ticket informally (e.g., "the LLM ticket", "Ritik's task"), do your best to infer the most likely Jira key.** For example, if the project key is 'SCRUM' and the user says "the LLM ticket", you should infer the key might be 'SCRUM-LLM' or search for a ticket with 'LLM' in its summary if possible. If no key can be confidently inferred, do not invent one.
    `,
});


const processStandupUpdateFlow = ai.defineFlow(
  {
    name: 'processStandupUpdateFlow',
    inputSchema: ProcessStandupUpdateInputSchema,
    outputSchema: ProcessStandupUpdateOutputSchema,
  },
  async (input) => {
    
    // Step 1: Call the AI to get a structured summary
    try {
        const { output } = await standupSummaryPrompt(input);
        
        if (!output) {
            throw new Error("AI did not return a valid summary. The model response was null.");
        }

        return {
            participantName: input.participantName,
            update: output.update,
            blocker: output.blocker,
            mentionedKeys: output.mentionedKeys,
        };

    } catch (e) {
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
        console.error("Standup processing error:", errorMessage);
        
        // Fallback to a non-AI-processed update if the model fails
        return {
            participantName: input.participantName,
            update: `(AI summary failed: ${errorMessage}) ${input.updateText}`, // Include the raw text
            blocker: 'Unknown',
            mentionedKeys: [],
        };
    }
  }
);


// Exported function to be called from the client
export async function processStandupUpdate(input: ProcessStandupUpdateInput): Promise<ProcessStandupUpdateOutput> {
  return processStandupUpdateFlow(input);
}
