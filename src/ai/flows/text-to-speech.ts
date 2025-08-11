'use server';

/**
 * @fileOverview A flow to convert text to speech.
 *
 * - textToSpeech - A function that takes text and converts it to audio.
 * - TextToSpeechInput - The input type for the textToSpeech function.
 * - TextToSpeechOutput - The return type for the textToSpeech function.
 */

import { standupAi } from '@/ai/standup-genkit';
import { z } from 'zod';
import wav from 'wav';
import { googleAI } from '@genkit-ai/googleai';

// Input and Output Schemas
const TextToSpeechInputSchema = z.string().describe("The text to be converted to speech. For multiple speakers, use the format 'Speaker1: message. Speaker2: message.'");
export type TextToSpeechInput = z.infer<typeof TextToSpeechInputSchema>;

const TextToSpeechOutputSchema = z.object({
  audio: z.string().describe("The audio response as a data URI (e.g., 'data:audio/wav;base64,...')."),
  error: z.string().optional().describe('An error message if audio generation failed.'),
});
export type TextToSpeechOutput = z.infer<typeof TextToSpeechOutputSchema>;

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

// Main Text-to-Speech Flow
const textToSpeechFlow = standupAi.defineFlow(
  {
    name: 'textToSpeechFlow',
    inputSchema: TextToSpeechInputSchema,
    outputSchema: TextToSpeechOutputSchema,
  },
  async (text) => {
    if (!text) {
      return { audio: '', error: 'No text was provided for speech conversion.' };
    }
    
    // Check if the prompt is for multiple speakers
    const isMultiSpeaker = text.includes('Speaker1:') || text.includes('Speaker2:');
    
    const speechConfig: any = {
      responseModalities: ['AUDIO'],
    };

    if (isMultiSpeaker) {
        speechConfig.speechConfig = {
             multiSpeakerVoiceConfig: {
                speakerVoiceConfigs: [
                  {
                    speaker: 'Speaker1',
                    voiceConfig: {
                      prebuiltVoiceConfig: { voiceName: 'Algenib' }, // Assistant voice
                    },
                  },
                  {
                    speaker: 'Speaker2',
                    voiceConfig: {
                      prebuiltVoiceConfig: { voiceName: 'Achernar' }, // A different voice for variation
                    },
                  },
                ],
            },
        }
    } else {
        speechConfig.speechConfig = {
            voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Algenib' },
            },
        }
    }

    try {
        // Convert the generated text response to speech.
        const { media } = await standupAi.generate({
          model: googleAI.model('gemini-2.5-flash-preview-tts'),
          config: speechConfig,
          prompt: text,
        });

        if (!media || !media.url) {
           return { audio: '', error: 'No audio media was returned from the TTS model.'};
        }

        const audioBuffer = Buffer.from(
          media.url.substring(media.url.indexOf(',') + 1),
          'base64'
        );
        const wavBase64 = await toWav(audioBuffer);

        return {
          audio: `data:audio/wav;base64,${wavBase64}`,
        };
    } catch (e) {
        const error = e instanceof Error ? e.message : 'An unknown error occurred.';
        console.error(`TTS Generation Failed: ${error}`);
        return { audio: '', error: `TTS Generation Failed: ${error}` };
    }
  }
);


// Exported main function
export async function textToSpeech(input: TextToSpeechInput): Promise<TextToSpeechOutput> {
  return textToSpeechFlow(input);
}
