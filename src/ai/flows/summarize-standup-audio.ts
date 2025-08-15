
'use server';

/**
 * @fileOverview An AI flow to process a user's daily standup update from an audio recording.
 *
 * - summarizeStandupAudio - Transcribes, summarizes, and stores the update from audio.
 * - SummarizeStandupAudioInput - The input type for the flow.
 * - SummarizeStandupAudioOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

// Schemas
const SummarizeStandupAudioInputSchema = z.object({
  participantName: z.string().describe('The name of the person giving the update.'),
  audioDataUri: z.string().describe(
    "A 30-second audio recording of the user's standup update, as a data URI that must include a MIME type (e.g., 'audio/webm') and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
  ),
});
export type SummarizeStandupAudioInput = z.infer<typeof SummarizeStandupAudioInputSchema>;

const SummarizeStandupAudioOutputSchema = z.object({
  summary: z.string().describe('The generated one-line summary of the standup update.'),
  mentionedKeys: z.array(z.string()).describe('A list of Jira ticket keys mentioned in the update.'),
  transcription: z.string().describe('The full transcription of the audio.'),
});
export type SummarizeStandupAudioOutput = z.infer<typeof SummarizeStandupAudioOutputSchema>;

// Define a structured prompt for reliable JSON output from audio
const audioSummaryPrompt = ai.definePrompt({
    name: 'summarizeStandupAudioPrompt',
    input: {
        schema: z.object({
            participantName: z.string(),
            audioDataUri: z.string(),
        }),
    },
    output: {
        schema: SummarizeStandupAudioOutputSchema,
    },
    prompt: `You are a Jira standup summarizer.
Listen to the provided audio of a standup update.
Your task is to perform three actions based on the audio:
1. Transcribe the entire audio update.
2. Create a short, one-line summary of the person's update.
3. Extract any Jira ticket numbers (e.g., SCRUM-101, PROJ-123) mentioned.

Name: {{participantName}}
Audio Update: {{media url=audioDataUri}}

Your response must be a JSON object with "summary" (string), "mentionedKeys" (array of strings), and "transcription" (string).`,
    config: { temperature: 0.3 }
});

const summarizeStandupAudioFlow = ai.defineFlow(
  {
    name: 'summarizeStandupAudioFlow',
    inputSchema: SummarizeStandupAudioInputSchema,
    outputSchema: SummarizeStandupAudioOutputSchema,
  },
  async (input) => {
    let structuredResult: SummarizeStandupAudioOutput;

    try {
        const { output } = await audioSummaryPrompt(input);
        
        if (!output) {
            throw new Error("AI model returned no output.");
        }
        structuredResult = output;

    } catch (e) {
        const errorMessage = e instanceof Error ? e.message : 'Unknown error';
        console.error("AI processing for standup audio failed.", e);
        // Fallback if AI summarization fails, providing a clear error message
        structuredResult = {
            summary: `(AI summary failed: ${errorMessage})`,
            mentionedKeys: [],
            transcription: '(Transcription failed)',
        };
    }
    
    // Store the result in Firestore
    try {
        await addDoc(collection(db, 'standups'), {
            participantName: input.participantName,
            summary: structuredResult.summary,
            transcription: structuredResult.transcription,
            mentionedKeys: structuredResult.mentionedKeys,
            timestamp: serverTimestamp(),
        });
    } catch (e) {
        console.error("Firestore error: Failed to save standup update.", e);
        // We can still return the summary to the client even if Firestore fails
    }

    // Return the summary and ticket details to the client
    return structuredResult;
  }
);

// Exported function to be called from the client
export async function summarizeStandupAudio(input: SummarizeStandupAudioInput): Promise<SummarizeStandupAudioOutput> {
  return summarizeStandupAudioFlow(input);
}
