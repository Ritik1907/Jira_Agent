
'use server';

/**
 * @fileOverview Converts a JQL query into a plain English explanation.
 *
 * - jqlToEnglishConversion - A function that handles the conversion process.
 * - JqlToEnglishInput - The input type for the jqlToEnglishConversion function.
 * - JqlToEnglishOutput - The return type for the jqlToEnglishConversion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const JqlToEnglishInputSchema = z.object({
  jqlQuery: z.string().describe('The JQL query to be explained.'),
});
export type JqlToEnglishInput = z.infer<typeof JqlToEnglishInputSchema>;

const JqlToEnglishOutputSchema = z.object({
  englishExplanation: z
    .string()
    .describe('The plain English explanation of the JQL query.'),
});
export type JqlToEnglishOutput = z.infer<typeof JqlToEnglishOutputSchema>;

export async function jqlToEnglishConversion(
  input: JqlToEnglishInput
): Promise<JqlToEnglishOutput> {
  return jqlToEnglishFlow(input);
}

const prompt = ai.definePrompt({
  name: 'jqlToEnglishPrompt',
  input: {schema: JqlToEnglishInputSchema},
  output: {schema: JqlToEnglishOutputSchema},
  prompt: `You are an expert in Jira Query Language (JQL). Your task is to explain a given JQL query in simple, easy-to-understand English.

JQL Query:
\`\`\`
{{{jqlQuery}}}
\`\`\`

Explain what this query does in plain English.`,
});

const jqlToEnglishFlow = ai.defineFlow(
  {
    name: 'jqlToEnglishFlow',
    inputSchema: JqlToEnglishInputSchema,
    outputSchema: JqlToEnglishOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
