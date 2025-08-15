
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

// Define a structured prompt for reliable JSON output
const summaryPrompt = ai.definePrompt({
    name: 'summarizeStandupUpdate',
    input: {
        schema: z.object({
            participantName: z.string(),
            updateText: z.string(),
        }),
    },
    output: {
        schema: ProcessStandupUpdateOutputSchema,
    },
    prompt: `You are a Jira standup summarizer.
Your task is to perform two actions based on the user's update:
1. Create a short, one-line summary of the person's update.
2. Extract any Jira ticket numbers (e.g., SCRUM-101, PROJ-123) mentioned.

Name: {{participantName}}
Update: "{{{updateText}}}"

Your response must be a JSON object with a "summary" (string) and "mentionedKeys" (array of strings).`,
    config: { temperature: 0.3 }
});


const processStandupUpdateFlow = ai.defineFlow(
  {
    name: 'processStandupUpdateFlow',
    inputSchema: ProcessStandupUpdateInputSchema,
    outputSchema: ProcessStandupUpdateOutputSchema,
  },
  async (input) => {
    let structuredResult: { summary: string; mentionedKeys: string[] };
    let transcription = input.updateText;

    try {
        // Step 1: Extract Jira ticket keys and generate a summary.
        const { output } = await summaryPrompt(input);
        
        if (!output) {
            throw new Error("AI model returned no output.");
        }
        structuredResult = output;

    } catch (e) {
        const error = e instanceof Error ? e.message : 'An unknown error occurred.';
        console.warn(`AI processing for standup update failed. Using raw transcript as fallback. Error: ${error}`);
        // Fallback if AI summarization fails
        structuredResult = {
            summary: `(AI summary failed: ${error})`,
            mentionedKeys: [], // Can't reliably extract keys without AI
        };
    }
    
    // Step 2: Store the result in Firestore
    try {
        await addDoc(collection(db, 'standups'), {
            participantName: input.participantName,
            summary: structuredResult.summary,
            transcription: transcription, // Always save the full transcript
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
