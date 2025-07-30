
'use server';
/**
 * @fileOverview A flow to generate or modify a design image from a text prompt.
 *
 * - createFigmaDesign - Generates a design image.
 * - CreateFigmaDesignInput - The input type for the createFigmaDesign function.
 * - CreateFigmaDesignOutput - The return type for the createFigmaDesign function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const CreateFigmaDesignInputSchema = z.object({
  prompt: z.string().describe('A detailed description of the design to generate or modify.'),
  baseImageUrl: z.string().optional().describe("An optional base image to modify, as a data URI."),
});
export type CreateFigmaDesignInput = z.infer<typeof CreateFigmaDesignInputSchema>;

const CreateFigmaDesignOutputSchema = z.object({
  imageUrl: z.string().describe("The generated image for the design, as a data URI."),
});
export type CreateFigmaDesignOutput = z.infer<typeof CreateFigmaDesignOutputSchema>;

export async function createFigmaDesign(input: CreateFigmaDesignInput): Promise<CreateFigmaDesignOutput> {
  return createFigmaDesignFlow(input);
}

const createFigmaDesignFlow = ai.defineFlow(
  {
    name: 'createFigmaDesignFlow',
    inputSchema: CreateFigmaDesignInputSchema,
    outputSchema: CreateFigmaDesignOutputSchema,
  },
  async ({ prompt, baseImageUrl }) => {
    
    const generationPrompt: any = baseImageUrl 
      ? [
          { media: { url: baseImageUrl } },
          { text: `Based on the provided image, apply the following changes: "${prompt}"` },
        ]
      : `Generate a high-fidelity, modern UI/UX design based on the following prompt. The output should be a clean, professional-looking mockup suitable for a web or mobile application. Focus on clear layout, good typography, and a cohesive color scheme. Do not include any text that says "sample" or "figma". Prompt: "${prompt}"`;

    const { media } = await ai.generate({
      model: 'googleai/gemini-2.0-flash-preview-image-generation',
      prompt: generationPrompt,
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    if (!media || !media.url) {
      throw new Error('Image generation failed.');
    }

    return {
      imageUrl: media.url,
    };
  }
);
