
'use server';
/**
 * @fileOverview A voice assistant flow that processes text and returns a spoken response.
 *
 * - voiceAssistant - A function that takes text, gets a response, and converts it to audio.
 * - VoiceAssistantInput - The input type for the voiceAssistant function.
 * - VoiceAssistantOutput - The return type for the voiceAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import wav from 'wav';
import { googleAI } from '@genkit-ai/googleai';

const VoiceAssistantInputSchema = z.string().describe('The text transcribed from the user\'s speech.');
export type VoiceAssistantInput = z.infer<typeof VoiceAssistantInputSchema>;

const VoiceAssistantOutputSchema = z.object({
  text: z.string().describe('The text response from the AI.'),
  audio: z.string().describe("The audio response as a data URI (e.g., 'data:audio/wav;base64,...')."),
});
export type VoiceAssistantOutput = z.infer<typeof VoiceAssistantOutputSchema>;

export async function voiceAssistant(input: VoiceAssistantInput): Promise<VoiceAssistantOutput> {
  return voiceAssistantFlow(input);
}

// Helper to convert raw PCM audio buffer to a Base64 encoded WAV file
async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    const bufs: any[] = [];
    writer.on('error', reject);
    writer.on('data', (d) => {
      bufs.push(d);
    });
    writer.on('end', () => {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

const voiceAssistantFlow = ai.defineFlow(
  {
    name: 'voiceAssistantFlow',
    inputSchema: VoiceAssistantInputSchema,
    outputSchema: VoiceAssistantOutputSchema,
  },
  async (query) => {
    // Step 1: Generate a text response based on the user's query.
    const textResponse = await ai.generate({
      prompt: `You are a helpful voice assistant. Your response will be read aloud, so keep it concise and conversational.
      User's query: "${query}"`,
      config: {
        // Lower temperature for more focused, less random responses
        temperature: 0.3,
      }
    });

    const responseText = textResponse.text;

    if (!responseText) {
      throw new Error('No text response was generated.');
    }

    // Step 2: Convert the generated text response to speech.
    const { media } = await ai.generate({
      model: googleAI.model('gemini-2.5-flash-preview-tts'),
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            // Using a prebuilt voice. Other options are available.
            prebuiltVoiceConfig: { voiceName: 'Algenib' },
          },
        },
      },
      prompt: responseText,
    });

    if (!media || !media.url) {
      throw new Error('No audio media was returned from the TTS model.');
    }

    // The returned audio is raw PCM data in a data URI. We need to convert it to WAV.
    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    const wavBase64 = await toWav(audioBuffer);

    // Step 3: Return both the text and the WAV audio data URI.
    return {
      text: responseText,
      audio: `data:audio/wav;base64,${wavBase64}`,
    };
  }
);
