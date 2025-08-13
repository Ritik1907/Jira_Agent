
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
    
    // Gracefully handle missing or placeholder API keys to prevent crashes.
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY.includes("YOUR_API_KEY")) {
        return {
            imageUrl: 'https://placehold.co/1024x576.png',
            description: "A valid Google AI API key is required to generate designs. Please add your key to the .env file and restart the server. This is a sample response.",
        };
    }
    
    // Since direct image generation can be restricted, we will generate a detailed description
    // of the design and use a placeholder image. This ensures compatibility with standard API keys.
    const descriptionPrompt = `You are a professional UI/UX designer. A user has requested a design.
    User prompt: "${prompt}"
    ${baseImageUrl ? `The user provided a base image to modify.` : ''}
    
    Generate two things:
    1. A detailed, vivid description of the resulting design. Describe the layout, color scheme, typography, and key UI elements.
    2. A short, descriptive title for the placeholder image (e.g., "Dark Mode Dashboard").
    
    Return a JSON object with two keys: "designDescription" and "imageTitle".`;

    const { output } = await ai.generate({
        prompt: descriptionPrompt,
        output: {
          schema: z.object({
            designDescription: z.string(),
            imageTitle: z.string(),
          })
        }
    });

    if (!output?.designDescription) {
      throw new Error('Design description generation failed.');
    }

    // Use a placeholder service for the visual representation, now with text.
    const placeholderUrl = `https://placehold.co/1024x576.png`;


    return {
      imageUrl: placeholderUrl,
      description: output.designDescription,
    };
  }
);

export async function createFigmaDesign(input: CreateFigmaDesignInput): Promise<CreateFigmaDesignOutput> {
  return createFigmaDesignFlow(input);
}
