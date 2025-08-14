
'use server';

/**
 * @fileOverview An AI flow to process a user's daily standup update.
 *
 * - processStandupUpdate - Extracts ticket info, summarizes the update, and stores it.
 * - ProcessStandupUpdateInput - The input type for the flow.
 * - ProcessStandupUpdateOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { googleAI } from '@genkit-ai/googleai';

// Schemas
const ProcessStandupUpdateInputSchema = z.object({
  participantName: z.string().describe('The name of the person giving the update.'),
  updateText: z.string().describe("The user's spoken standup update."),
});
export type ProcessStandupUpdateInput = z.infer<typeof ProcessStandupUpdateInputSchema>;

const ProcessStandupUpdateOutputSchema = z.object({
  summary: z.string().describe('The generated one-line summary of the standup update.'),
  mentionedKeys: z.array(z.string()).describe('A list of Jira ticket keys mentioned in the update.'),
});
export type ProcessStandupUpdateOutput = z.infer<typeof ProcessStandupUpdateOutputSchema>;


const processStandupUpdateFlow = ai.defineFlow(
  {
    name: 'processStandupUpdateFlow',
    inputSchema: ProcessStandupUpdateInputSchema,
    outputSchema: ProcessStandupUpdateOutputSchema,
  },
  async (input) => {
    let structuredResult: { summary: string; mentionedKeys: string[] };

    try {
        // Step 1: Extract Jira ticket keys and generate a summary in one go.
        const summaryPrompt = `You are a team lead running a standup meeting. Analyze the following update from a team member and perform two tasks:
        1.  Generate a concise, one-line summary of their status.
        2.  Extract any Jira ticket keys (e.g., PROJ-123) mentioned.

        **Participant:** {{participantName}}
        
        **Their Verbal Update:**
        "{{{updateText}}}"
        
        Your response must be a JSON object with a "summary" (string) and "mentionedKeys" (array of strings).`;

        const { output } = await ai.generate({
          prompt: summaryPrompt,
          model: googleAI.model("gemini-1.5-flash"),
          context: {
            participantName: input.participantName,
            updateText: input.updateText,
          },
          output: {
              schema: z.object({
                  summary: z.string(),
                  mentionedKeys: z.array(z.string()),
              })
          },
          config: { temperature: 0.3 },
        });

        if (!output) {
            throw new Error("AI model returned no output.");
        }
        structuredResult = output;

    } catch (e) {
        console.warn("AI processing for standup update failed. Using raw transcript as fallback.", e);
        // Fallback if AI summarization fails
        structuredResult = {
            summary: `(AI summary failed) Raw update: ${input.updateText}`,
            mentionedKeys: [], // Can't reliably extract keys without AI
        };
    }
    
    // Step 2: Store the result in Firestore
    try {
        await addDoc(collection(db, 'standups'), {
            participantName: input.participantName,
            summary: structuredResult.summary,
            mentionedKeys: structuredResult.mentionedKeys,
            timestamp: serverTimestamp(),
        });
    } catch (e) {
        console.error("Firestore error: Failed to save standup update.", e);
        // We can still return the summary to the client even if Firestore fails
    }

    // Step 3: Return the summary and ticket details to the client
    return structuredResult;
  }
);


// Exported function to be called from the client
export async function processStandupUpdate(input: ProcessStandupUpdateInput): Promise<ProcessStandupUpdateOutput> {
  return processStandupUpdateFlow(input);
}
