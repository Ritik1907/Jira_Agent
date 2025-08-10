
'use server';
/**
 * @fileOverview An AI flow to process a user's daily standup update.
 *
 * - processStandupUpdate - Extracts ticket info, summarizes the update, and stores it.
 * - ProcessStandupUpdateInput - The input type for the flow.
 * - ProcessStandupUpdateOutput - The return type for the flow.
 */

import { standupAi } from '@/ai/standup-genkit';
import { z } from 'zod';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { addCommentToJiraIssue } from './add-comment-to-jira-issue';
import { googleAI } from '@genkit-ai/googleai';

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
  blockers: z.string().optional().describe('Any blockers the user mentioned.'),
  mentionedKeys: z.array(z.string()).describe('A list of Jira ticket keys mentioned in the update.'),
});
export type ProcessStandupUpdateOutput = z.infer<typeof ProcessStandupUpdateOutputSchema>;

// Tool to extract Jira ticket keys from text
const extractJiraKeysTool = standupAi.defineTool(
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
    const regex = /([A-Z]+-[0-9]+)/gi;
    const matches = text.match(regex) || [];
    return { keys: Array.from(new Set(matches.map(key => key.toUpperCase()))) };
  }
);

const addCommentTool = standupAi.defineTool({
    name: 'addCommentToJira',
    description: 'Adds a comment to a specific Jira issue.',
    inputSchema: z.object({
        issueKey: z.string(),
        commentBody: z.string(),
        jiraUrl: z.string(),
        jiraEmail: z.string(),
        jiraApiToken: z.string(),
    }),
    outputSchema: z.object({
        success: z.boolean(),
    }),
}, async (input) => {
    const result = await addCommentToJiraIssue(input);
    return { success: result.success };
});


// Exported function to be called from the client
export async function processStandupUpdate(input: ProcessStandupUpdateInput): Promise<ProcessStandupUpdateOutput> {
  return processStandupUpdateFlow(input);
}


// Main flow
const processStandupUpdateFlow = standupAi.defineFlow(
  {
    name: 'processStandupUpdateFlow',
    inputSchema: ProcessStandupUpdateInputSchema,
    outputSchema: ProcessStandupUpdateOutputSchema,
  },
  async (input) => {
    // Step 1: Extract Jira ticket keys from the update text
    const { keys } = await extractJiraKeysTool({ text: input.updateText });

    let ticketContext = "No Jira tickets were mentioned.";
    if (keys.length > 0) {
      ticketContext = `The user mentioned the following Jira tickets: ${keys.join(', ')}.`;
    }
    
    // Step 2: Generate summary and identify blockers
    const summaryPrompt = `You are a team lead running a standup meeting. A team member, {{participantName}}, has provided an update.
    Based on their update, generate a concise, one-line summary of their status and identify any blockers they mentioned.
    
    **Participant:** {{participantName}}
    
    **Their Verbal Update:**
    "{{{updateText}}}"
    
    **Jira Ticket Context:**
    {{{ticketContext}}}
    
    Your response should be structured as a JSON object with a "summary" and an optional "blockers" field.`;

    const { output: structuredSummary } = await standupAi.generate({
      prompt: summaryPrompt,
      model: googleAI.model("gemini-1.5-flash"),
      context: {
        participantName: input.participantName,
        updateText: input.updateText,
        ticketContext: ticketContext,
      },
      output: {
          schema: z.object({
              summary: z.string(),
              blockers: z.string().optional(),
          })
      },
      config: { temperature: 0.3 },
    });

    if (!structuredSummary) {
        throw new Error("Failed to generate a summary for the standup update.");
    }
    
    // Step 3: Add the update as a comment to each mentioned Jira ticket
    if (keys.length > 0) {
        const commentBody = `Standup update from ${input.participantName}:\n\n${input.updateText}`;
        for (const key of keys) {
            await addCommentTool({ 
                issueKey: key, 
                commentBody,
                jiraUrl: input.jiraUrl,
                jiraEmail: input.jiraEmail,
                jiraApiToken: input.jiraApiToken,
            });
        }
    }
    
    // Step 4: Store the result in Firestore
    try {
        await addDoc(collection(db, 'standups'), {
            participantName: input.participantName,
            summary: structuredSummary.summary,
            blockers: structuredSummary.blockers || null,
            mentionedKeys: keys,
            timestamp: serverTimestamp(),
        });
    } catch (e) {
        console.error("Firestore error: Failed to save standup update.", e);
    }

    // Step 5: Return the summary, blockers, and ticket details to the client
    return { ...structuredSummary, mentionedKeys: keys };
  }
);
