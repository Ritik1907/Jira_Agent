'use server';

/**
 * @fileOverview Creates a plan for bulk-updating Jira tickets based on an English command.
 * 
 * - createBulkActionPlan - A function that handles the planning process.
 * - CreateBulkActionPlanInput - The input type for the createBulkActionPlan function.
 * - CreateBulkActionPlanOutput - The return type for the createBulkActionPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CreateBulkActionPlanInputSchema = z.object({
  command: z.string().describe('The plain English command for the bulk action.'),
});
export type CreateBulkActionPlanInput = z.infer<typeof CreateBulkActionPlanInputSchema>;

const CreateBulkActionPlanOutputSchema = z.object({
  jql: z.string().describe('The JQL query to select the tickets for the bulk action.'),
  targetStatus: z.string().describe('The target status to move the tickets to.'),
  reasoning: z.string().describe('A step-by-step explanation of how the JQL and target status were determined from the user command.'),
});
export type CreateBulkActionPlanOutput = z.infer<typeof CreateBulkActionPlanOutputSchema>;

const prompt = ai.definePrompt({
  name: 'createBulkActionPlanPrompt',
  input: {schema: CreateBulkActionPlanInputSchema},
  output: {schema: CreateBulkActionPlanOutputSchema},
  prompt: `You are a Jira expert who helps users perform bulk actions. Your task is to interpret a user's command and create a plan by generating a JQL query and identifying the target status.

User Command:
"{{{command}}}"

**Instructions:**

1.  **Identify the target tickets:**
    *   Look for a sprint, epic, or fix version in the command.
    *   If a sprint is mentioned, use a query like \`sprint = "Sprint Name"\`.
    *   If an epic is mentioned, use a query like \`"Epic Link" = "EPIC-KEY" or parent = "EPIC-KEY"\`. Note that you may need to infer the epic key if a name is provided.
    *   If a fix version is mentioned, use a query like \`fixVersion = "Version Name"\`.
    *   The JQL should only select tickets that are not already in the target status.

2.  **Identify the target status:**
    *   Determine the desired new status for the tickets (e.g., "Done", "In Progress", "Closed").

3.  **Provide Reasoning:**
    *   Explain step-by-step how you derived the JQL and the target status from the user's command.

**Example:**
*Command:* "Move all tickets in the 'Phoenix Q3' sprint to Done."
*JQL:* \`sprint = "Phoenix Q3" AND status != "Done"\`
*Target Status:* "Done"
*Reasoning:* "The user wants to act on tickets in the 'Phoenix Q3' sprint. The target status is 'Done'. The JQL selects all tickets in that sprint that are not already 'Done'."

Now, generate the plan for the user's command.`,
});

const createBulkActionPlanFlow = ai.defineFlow(
  {
    name: 'createBulkActionPlanFlow',
    inputSchema: CreateBulkActionPlanInputSchema,
    outputSchema: CreateBulkActionPlanOutputSchema,
  },
  async (input) => {
    // Gracefully handle missing or placeholder API keys to prevent crashes.
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY.includes("YOUR_API_KEY")) {
        return {
            jql: `status != "Done" /* Sample JQL */`,
            targetStatus: 'Done',
            reasoning: 'This is a sample plan because a valid API key is not configured. Please add your Google AI API key to the .env file to generate real plans.',
        };
    }
    const {output} = await prompt(input);
    return output!;
  }
);


export async function createBulkActionPlan(input: CreateBulkActionPlanInput): Promise<CreateBulkActionPlanOutput> {
  return createBulkActionPlanFlow(input);
}
