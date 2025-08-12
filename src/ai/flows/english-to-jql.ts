
'use server';

/**
 * @fileOverview Converts a plain English Jira search query into JQL.
 *
 * - englishToJqlConversion - A function that handles the conversion process.
 * - EnglishToJqlInput - The input type for the englishToJqlConversion function.
 * - EnglishToJqlOutput - The return type for the englishToJqlConversion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnglishToJqlInputSchema = z.object({
  englishQuery: z.string().describe('The plain English search query.'),
});
export type EnglishToJqlInput = z.infer<typeof EnglishToJqlInputSchema>;

const EnglishToJqlOutputSchema = z.object({
  jqlQuery: z.string().describe('The converted JQL query.'),
});
export type EnglishToJqlOutput = z.infer<typeof EnglishToJqlOutputSchema>;

const prompt = ai.definePrompt({
  name: 'englishToJqlPrompt',
  input: {schema: EnglishToJqlInputSchema},
  output: {schema: EnglishToJqlOutputSchema},
  prompt: `You are an expert in Jira Query Language (JQL). Convert the following plain English search query into a valid JQL query.

Pay close attention to reserved JQL characters (like '/', '.', ';', etc.) within search terms. If a search term contains a reserved character, you MUST enclose the term in single or double quotes. For example, a search for "bug/feature" should be formatted as 'summary ~ "bug/feature"' or 'summary ~ "bug\\/feature"'.

English Query: {{{englishQuery}}}

JQL Query:`,
});

const englishToJqlFlow = ai.defineFlow(
  {
    name: 'englishToJqlFlow',
    inputSchema: EnglishToJqlInputSchema,
    outputSchema: EnglishToJqlOutputSchema,
  },
  async (input) => {
    // Gracefully handle missing or placeholder API keys to prevent crashes.
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY.includes("YOUR_API_KEY")) {
        // Return a sample response instead of throwing an error.
        return {
            jqlQuery: `project = "PROJ" AND summary ~ "${input.englishQuery.substring(0, 20)}..." /* Sample JQL - Add a valid API key */`,
        };
    }

    const {output} = await prompt(input);
    return output!;
  }
);

export async function englishToJqlConversion(input: EnglishToJqlInput): Promise<EnglishToJqlOutput> {
  return englishToJqlFlow(input);
}
