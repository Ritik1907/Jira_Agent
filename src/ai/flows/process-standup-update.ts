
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

// Schemas
const ProcessStandupUpdateInputSchema = z.object({
  participantName: z.string().describe('The name of the person giving the update.'),
  updateText: z.string().describe("The user's spoken standup update."),
});
export type ProcessStandupUpdateInput = z.infer<typeof ProcessStandupUpdateInputSchema>;

const ProcessStandupUpdateOutputSchema = z.object({
  participantName: z.string(),
  update: z.string().describe("A summary of what the user worked on and plans to work on."),
  blocker: z.string().describe("Any blockers the user mentioned. Should be 'None' if no blockers are mentioned."),
  mentionedKeys: z.array(z.string()).optional().describe('A list of any Jira issue keys (e.g., "PROJ-123") mentioned in the transcript.'),
  transcription: z.string(), // Keep the original transcript
});
export type ProcessStandupUpdateOutput = z.infer<typeof ProcessStandupUpdateOutputSchema>;


const standupSummaryPrompt = ai.definePrompt({
    name: 'standupSummaryPrompt',
    input: { schema: z.object({ updateText: z.string() }) },
    output: { schema: z.object({
        update: z.string(),
        blocker: z.string(),
        mentionedKeys: z.array(z.string()).optional(),
    })},
    prompt: `You are an expert at summarizing daily standup meetings.
    Analyze the following transcript from a team member.

    Transcript:
    "{{{updateText}}}"

    **Your Task:**
    1.  Create a concise summary of their update (what they did, what they are doing).
    2.  Identify any blockers or impediments they mentioned. If they don't mention any, explicitly state 'None'.
    3.  Extract any Jira issue keys mentioned in the text. A Jira key is typically one or more uppercase letters, a hyphen, and a number (e.g., PHOENIX-123, RIT-5, JIRA-999). Return these as a list of strings. If none are found, return an empty list or omit the field.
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
        const { output } = await standupSummaryPrompt({ updateText: input.updateText });
        
        if (!output) {
            throw new Error("AI did not return a valid summary.");
        }

        return {
            participantName: input.participantName,
            update: output.update,
            blocker: output.blocker,
            mentionedKeys: output.mentionedKeys,
            transcription: input.updateText,
        };

    } catch (e) {
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
        console.error("Standup processing error:", errorMessage);
        
        // Return a structured error response instead of crashing
        return {
            participantName: input.participantName,
            update: `(AI summary failed: ${errorMessage})`,
            blocker: 'Unknown',
            transcription: input.updateText,
            mentionedKeys: [],
        };
    }
  }
);


// Exported function to be called from the client
export async function processStandupUpdate(input: ProcessStandupUpdateInput): Promise<ProcessStandupUpdateOutput> {
  return processStandupUpdateFlow(input);
}

    