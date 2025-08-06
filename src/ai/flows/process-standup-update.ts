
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
import { searchJira } from '@/lib/actions';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

// Schemas
const ProcessStandupUpdateInputSchema = z.object({
  participantName: z.string().describe('The name of the person giving the update.'),
  updateText: z.string().describe("The user's spoken standup update."),
  jiraUrl: z.string(),
  jiraEmail: z.string(),
  jiraApiToken: z.string(),
});
export type ProcessStandupUpdateInput = z.infer<typeof ProcessStandupUpdateInputSchema>;

const ProcessStandupUpdateOutputSchema = z.object({
  summary: z.string().describe('The generated one-line summary of the standup update.'),
  tickets: z.array(z.object({
    key: z.string(),
    summary: z.string(),
  })).describe('A list of Jira tickets mentioned in the update with their summaries.'),
});
export type ProcessStandupUpdateOutput = z.infer<typeof ProcessStandupUpdateOutputSchema>;


// Tool to extract Jira ticket keys from text
const extractJiraKeysTool = ai.defineTool(
  {
    name: 'extractJiraKeys',
    description: 'Extracts all Jira ticket keys (e.g., PROJ-123) from a given text.',
    inputSchema: z.object({
      text: z.string(),
    }),
    outputSchema: z.object({
      keys: z.array(z.string()),
    }),
  },
  async ({ text }) => {
    // A simple regex is often sufficient for this task.
    const regex = /([A-Z]+-[0-9]+)/gi; // Make it case-insensitive
    const matches = text.match(regex) || [];
    return { keys: Array.from(new Set(matches.map(key => key.toUpperCase()))) }; // Return unique, uppercase keys
  }
);

// Exported function to be called from the client
export async function processStandupUpdate(input: ProcessStandupUpdateInput): Promise<ProcessStandupUpdateOutput> {
  return processStandupUpdateFlow(input);
}


// Main flow
const processStandupUpdateFlow = ai.defineFlow(
  {
    name: 'processStandupUpdateFlow',
    inputSchema: ProcessStandupUpdateInputSchema,
    outputSchema: ProcessStandupUpdateOutputSchema,
  },
  async (input) => {
    // Step 1: Extract Jira ticket keys from the update text
    const { keys } = await extractJiraKeysTool({ text: input.updateText });

    let tickets: { key: string; summary: string }[] = [];
    let ticketContext = "No Jira tickets were mentioned.";

    // Step 2: If keys are found, fetch their summaries from Jira
    if (keys.length > 0) {
      const jql = `key in (${keys.join(',')})`;
      const searchResult = await searchJira({
        jql,
        jiraUrl: input.jiraUrl,
        jiraEmail: input.jiraEmail,
        jiraApiToken: input.jiraApiToken,
      });

      if (!('error' in searchResult)) {
        tickets = searchResult.map(issue => ({ key: issue.key, summary: issue.summary }));
        ticketContext = `The user mentioned the following Jira tickets:\n${tickets.map(t => `- ${t.key}: ${t.summary}`).join('\n')}`;
      } else {
        ticketContext = `Could not fetch details for the mentioned tickets: ${keys.join(', ')}. Error: ${searchResult.error}`;
      }
    }
    
    // Step 3: Generate a one-line summary using the user's update and the fetched ticket context
    const prompt = `You are a team lead running a standup meeting. A team member, {{participantName}}, has provided an update.
    Based on their update and the context from any Jira tickets they mentioned, generate a concise, one-line summary of their status.
    
    **Participant:** {{participantName}}
    
    **Their Verbal Update:**
    "{{{updateText}}}"
    
    **Jira Ticket Context:**
    {{{ticketContext}}}
    
    **One-Line Summary:**`;

    const { text: summary } = await ai.generate({
      prompt: prompt,
      model: ai.model("googleai/gemini-2.0-flash"),
      context: {
        participantName: input.participantName,
        updateText: input.updateText,
        ticketContext: ticketContext,
      },
      config: { temperature: 0.3 },
    });
    
    if (!summary) {
        throw new Error("Failed to generate a summary for the standup update.");
    }
    
    // Step 4: Store the result in Firestore
    try {
        await addDoc(collection(db, 'standups'), {
            participantName: input.participantName,
            summary: summary,
            tickets: tickets,
            timestamp: serverTimestamp(),
        });
    } catch (e) {
        console.error("Firestore error: Failed to save standup update.", e);
        // We don't throw an error here, as the primary goal is to return the summary to the user.
        // Logging is sufficient.
    }

    // Step 5: Return the summary and ticket details to the client
    return { summary, tickets };
  }
);
