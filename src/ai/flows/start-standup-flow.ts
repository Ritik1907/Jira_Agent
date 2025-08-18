
'use server';

/**
 * @fileOverview An AI flow to start a daily standup meeting.
 *
 * - runStandupFlow - Fetches team members from Jira and generates a welcome message.
 * - StartStandupInput - The input type for the flow.
 * - StartStandupOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { searchJira } from '@/lib/actions';
import { textToSpeech } from './text-to-speech';
import { googleAI } from '@genkit-ai/googleai';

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
    
    let participants = users;
    if (participants.length === 0) {
      // Fallback to dummy users if Jira search fails or returns no one
      participants = ['Ritik', 'Jane'];
    }


    // Step 2: Generate a welcome message with the first user's name
    const firstUser = participants[0];
    let welcomeText = `Hello team, let's start the standup. Kicking off with ${firstUser}. What did you do yesterday, what are you doing today, and are there any blockers?`;

    try {
        const prompt = `You are an efficient and friendly standup meeting facilitator. 
        Your tone is welcoming and energetic.
        Start the meeting by greeting the team and then prompt the first person for their update.
        The prompt should ask what they did, what they plan to do next, and if they have any blockers.
        
        The first person to give their update is {{firstUser}}.`;

        const { text: generatedText } = await ai.generate({
            prompt: prompt,
            model: googleAI.model("gemini-1.5-flash"),
            context: {
                firstUser,
            },
            config: { temperature: 0.7 },
        });

        if (generatedText) {
            welcomeText = generatedText;
        }

    } catch (e) {
        console.warn("AI welcome message generation failed. Using fallback.", e);
        // We already have a fallback `welcomeText` defined, so we just log the error and continue.
    }
    

    // Step 3: Convert the welcome message to speech
    let welcomeAudio = '';
    try {
        const ttsResult = await textToSpeech(welcomeText);
        if (ttsResult.audio && !ttsResult.error) {
            welcomeAudio = ttsResult.audio;
        } else {
             console.warn("Text-to-speech conversion failed.", ttsResult.error);
        }
    } catch(e) {
        console.warn("Text-to-speech flow failed. Proceeding without audio.", e);
    }
    

    // Step 4: Return the participants and the welcome audio
    return {
      participants: participants,
      welcomeAudio: welcomeAudio,
    };
  }
);


// Exported function to be called from the client
export async function runStandupFlow(input: StartStandupInput): Promise<StartStandupOutput> {
  return standupConductorFlow(input);
}
