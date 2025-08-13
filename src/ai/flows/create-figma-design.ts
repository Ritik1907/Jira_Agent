
'use server';

/**
 * @fileOverview A flow to generate or modify a design from a text prompt.
 *
 * - createFigmaDesign - Generates a design image.
 * - CreateFigmaDesignInput - The input type for the createFigmaDesign function.
 * - CreateFigmaDesignOutput - The return type for the createFigmaDesign function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { googleAI } from '@genkit-ai/googleai';

const CreateFigmaDesignInputSchema = z.object({
  prompt: z.string().describe('A detailed description of the design to generate or modify.'),
  baseImageUrl: z.string().optional().describe("An optional base image to modify, as a data URI."),
});
export type CreateFigmaDesignInput = z.infer<typeof CreateFigmaDesignInputSchema>;

const CreateFigmaDesignOutputSchema = z.object({
  imageUrl: z.string().describe("The generated image for the design, as a data URI or placeholder URL."),
  description: z.string().describe("A textual description of the generated design."),
});
export type CreateFigmaDesignOutput = z.infer<typeof CreateFigmaDesignOutputSchema>;

const createFigmaDesignFlow = ai.defineFlow(
  {
    name: 'createFigmaDesignFlow',
    inputSchema: CreateFigmaDesignInputSchema,
    outputSchema: CreateFigmaDesignOutputSchema,
  },
  async ({ prompt, baseImageUrl }) => {
    
    // Gracefully handle missing or placeholder API keys to prevent crashes before making the API call.
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY.includes("YOUR_API_KEY")) {
        return {
            imageUrl: 'https://placehold.co/1024x576.png',
            description: "A valid Google AI API key is required to generate designs. Please add your key to the .env file and restart the server. This is a sample response.",
        };
    }
    
    try {
        const generationPrompt = baseImageUrl 
            ? [{ media: { url: baseImageUrl } }, { text: `Modify this design with the following instructions: ${prompt}` }]
            : `Generate a high-fidelity, modern UI/UX design based on the following prompt. The output should be a clean, professional-looking mockup suitable for a web or mobile application. Focus on clear layout, good typography, and a cohesive color scheme. Do not include any text that says "sample" or "figma". Prompt: "${prompt}"`;

        const { media } = await ai.generate({
          model: 'googleai/gemini-2.0-flash-preview-image-generation',
          prompt: generationPrompt,
          config: {
            responseModalities: ['TEXT', 'IMAGE'],
          },
        });
        
        if (!media || !media.url) {
            throw new Error('Image generation failed to return a valid image.');
        }

        return {
            imageUrl: media.url,
            description: `A design based on your prompt: "${prompt}"`,
        };

    } catch (e) {
        console.error("Image Generation Error:", e);
        // Fallback to description generation if image generation fails (e.g., invalid key, model access)
        const descriptionPrompt = `You are a professional UI/UX designer. A user has requested a design, but the image generation failed. 
        Instead of an image, generate a detailed, vivid description of the UI/UX design you would have created. 
        Describe the layout, color scheme, typography, and key UI elements.
        The original user prompt was: "${prompt}"`;

        const { text: designDescription } = await ai.generate({
            prompt: descriptionPrompt,
        });

        if (!designDescription) {
            throw new Error('Fallback description generation also failed.');
        }
        
        return {
            imageUrl: 'https://placehold.co/1024x576.png',
            description: `Image generation failed. This might be due to an invalid API key or model access restrictions. Here is a description of the design instead: ${designDescription}`,
        };
    }
  }
);

export async function createFigmaDesign(input: CreateFigmaDesignInput): Promise<CreateFigmaDesignOutput> {
  return createFigmaDesignFlow(input);
}
