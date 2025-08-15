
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
  success: z.boolean().describe('Whether the update was saved successfully.'),
  transcription: z.string().describe('The saved transcription of the standup update.'),
  error: z.string().optional().describe('An error message if saving failed.'),
});
export type ProcessStandupUpdateOutput = z.infer<typeof ProcessStandupUpdateOutputSchema>;


const processStandupUpdateFlow = ai.defineFlow(
  {
    name: 'processStandupUpdateFlow',
    inputSchema: ProcessStandupUpdateInputSchema,
    outputSchema: ProcessStandupUpdateOutputSchema,
  },
  async (input) => {
    
    // Step 1: Store the result in Firestore
    try {
        await addDoc(collection(db, 'standups'), {
            participantName: input.participantName,
            transcription: input.updateText,
            timestamp: serverTimestamp(),
        });

        // Step 2: Return a success response to the client
        return {
            success: true,
            transcription: input.updateText,
        };

    } catch (e) {
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
        console.error("Firestore error: Failed to save standup update.", errorMessage);
        
        // Return a structured error response instead of crashing
        return {
            success: false,
            transcription: input.updateText, // Still return the text so it's not lost
            error: `Failed to save update to Firestore. Please check server logs and Firebase configuration. Details: ${errorMessage}`,
        };
    }
  }
);


// Exported function to be called from the client
export async function processStandupUpdate(input: ProcessStandupUpdateInput): Promise<ProcessStandupUpdateOutput> {
  return processStandupUpdateFlow(input);
}
