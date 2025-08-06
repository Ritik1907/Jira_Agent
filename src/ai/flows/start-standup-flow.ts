
'use server';
/**
 * @fileOverview An AI flow to start a daily standup meeting.
 *
 * - startStandupFlow - Fetches team members from Jira and generates a welcome message.
 * - StartStandupInput - The input type for the flow.
 * - StartStandupOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { searchJira } from '@/lib/actions';
import { textToSpeech } from './text-to-speech';

// Schemas
const StartStandupInputSchema = z.object({
  jiraProjectKey: z.string().describe("The Jira project key to fetch users from (e.g., 'PHOENIX')."),
  jiraUrl: z.string(),
  jiraEmail: z.string(),
  jiraApiToken: z.string(),
});
export type StartStandupInput = z.infer<typeof StartStandupInputSchema>;

const StartStandupOutputSchema = z.object({
  participants: z.array(z.string()).describe('A list of participant names fetched from Jira.'),
  welcomeAudio: z.string().describe("The welcome audio as a data URI."),
});
export type StartStandupOutput = z.infer<typeof StartStandupOutputSchema>;


// Tool to get users from a Jira project
const getJiraUsersTool = ai.defineTool(
  {
    name: 'getJiraUsers',
    description: 'Gets a unique list of users assigned to issues in a specific Jira project.',
    inputSchema: z.object({
      jql: z.string(),
      jiraUrl: z.string(),
      jiraEmail: z.string(),
      jiraApiToken: z.string(),
    }),
    outputSchema: z.object({
      users: z.array(z.string()),
    }),
  },
  async ({ jql, jiraUrl, jiraEmail, jiraApiToken }) => {
    const searchResult = await searchJira({ jql, jiraUrl, jiraEmail, jiraApiToken });
    
    if ('error' in searchResult) {
      // Return an empty list if there's an error, the flow can handle it
      return { users: [] };
    }
    
    const userSet = new Set<string>();
    searchResult.forEach(issue => {
      // The assignee field is an object with a displayName property
      if (issue.assignee && issue.assignee.displayName) {
        userSet.add(issue.assignee.displayName);
      }
    });
    
    return { users: Array.from(userSet) };
  }
);


// Exported function to be called from the client
export async function startStandupFlow(input: StartStandupInput): Promise<StartStandupOutput> {
  return standupConductorFlow(input);
}


// Main flow
const standupConductorFlow = ai.defineFlow(
  {
    name: 'standupConductorFlow',
    inputSchema: StartStandupInputSchema,
    outputSchema: StartStandupOutputSchema,
  },
  async (input) => {
    // Step 1: Get list of users from Jira
    const { users } = await getJiraUsersTool({
      jql: `project = "${input.jiraProjectKey}" AND assignee is not EMPTY ORDER BY updated DESC`,
      ...input,
    });

    if (users.length === 0) {
      const errorMessage = "I couldn't find any assigned users in that project. Let's start with you. What's your name?";
      const { audio } = await textToSpeech(errorMessage);
      return {
        participants: [],
        welcomeAudio: audio,
      };
    }

    // Step 2: Generate a welcome message with the first user's name
    const firstUser = users[0];
    const prompt = `You are a friendly and efficient standup meeting facilitator.
      Generate a brief, welcoming opening line to start the daily standup.
      The first person to give an update is {{firstUser}}.
      
      Example: "Good morning, team! Time for our daily standup. Let's kick things off with {{firstUser}}. What's your update?"`;

    const { text: welcomeText } = await ai.generate({
      prompt: prompt,
      model: ai.model("googleai/gemini-2.0-flash"),
      context: {
        firstUser,
      },
      config: { temperature: 0.7 },
    });
    
    if (!welcomeText) {
        throw new Error("Failed to generate a welcome message.");
    }

    // Step 3: Convert the welcome message to speech
    const { audio: welcomeAudio } = await textToSpeech(welcomeText);

    // Step 4: Return the participants and the welcome audio
    return {
      participants: users,
      welcomeAudio,
    };
  }
);
