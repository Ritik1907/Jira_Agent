'use server';

/**
 * @fileOverview A voice assistant flow that can use tools to perform actions.
 *
 * - voiceAssistant - A function that takes text, gets a response, and converts it to audio.
 * - VoiceAssistantInput - The input type for the voiceAssistant function.
 * - VoiceAssistantOutput - The return type for the voiceAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { googleAI } from '@genkit-ai/googleai';
import { createTicketFromPrompt } from './create-ticket-from-prompt';
import { searchJira } from '@/lib/actions';
import credentials from '@/lib/figma-jira-credentials.json';
import { englishToJqlConversion } from './english-to-jql';
import { textToSpeech } from './text-to-speech';

// Input and Output Schemas
const VoiceAssistantInputSchema = z.object({
    query: z.string().describe("The text transcribed from the user's speech."),
    jiraUrl: z.string().optional(),
    jiraEmail: z.string().optional(),
    jiraApiToken: z.string().optional(),
});
export type VoiceAssistantInput = z.infer<typeof VoiceAssistantInputSchema>;

const VoiceAssistantOutputSchema = z.object({
  text: z.string().describe('The text response from the AI.'),
  audio: z.string().optional().describe("The audio response as a data URI (e.g., 'data:audio/wav;base64,...')."),
  actionUrl: z.string().optional().describe('An optional URL for the client to open (e.g., to create a Jira ticket).'),
});
export type VoiceAssistantOutput = z.infer<typeof VoiceAssistantOutputSchema>;

// #region AI Tools (Defined at the top level)
const createJiraTicketTool = ai.defineTool(
    {
        name: 'createJiraTicket',
        description: 'Creates a Jira ticket from a user prompt. Use this when the user asks to create a bug, task, story, or epic.',
        inputSchema: z.object({
            prompt: z.string().describe('The user\'s full request, e.g., "create a bug in PHOENIX for the broken login button".'),
        }),
        outputSchema: z.object({
            projectKey: z.string(),
            summary: z.string(),
            description: z.string(),
            issueType: z.string(),
            priority: z.string().optional(),
            assignee: z.string().optional(),
        }),
    },
    async (input) => createTicketFromPrompt(input)
);

const searchJiraTool = ai.defineTool(
    {
        name: 'searchJira',
        description: 'Searches Jira for issues using a natural language query.',
        inputSchema: z.object({
            query: z.string().describe('The user\'s search query, e.g., "my open bugs" or "stories in the current sprint".'),
            jiraUrl: z.string(),
            jiraEmail: z.string(),
            jiraApiToken: z.string(),
        }),
        outputSchema: z.array(z.object({
            key: z.string(),
            summary: z.string(),
        })),
    },
    async (input) => {
        const { jqlQuery } = await englishToJqlConversion({ englishQuery: input.query });
        const results = await searchJira({
            jql: jqlQuery,
            jiraUrl: input.jiraUrl,
            jiraEmail: input.jiraEmail,
            jiraApiToken: input.jiraApiToken,
        });
        if ('error' in results) {
            // Let the LLM handle the error response
            throw new Error(`Jira search failed: ${results.error}`);
        }
        return results.map(issue => ({ key: issue.key, summary: issue.summary }));
    }
);
// #endregion

// Main Voice Assistant Flow
const voiceAssistantFlow = ai.defineFlow(
  {
    name: 'voiceAssistantFlow',
    inputSchema: VoiceAssistantInputSchema,
    outputSchema: VoiceAssistantOutputSchema,
  },
  async (input) => {
    const { query, jiraUrl, jiraEmail, jiraApiToken } = input;
    
    const { text: responseText, toolRequest } = await ai.generate({
      model: googleAI.model('gemini-1.5-flash'),
      prompt: `You are a helpful voice assistant. Your response will be read aloud, so keep it concise and conversational.
        User's query: "${query}"`,
      tools: [createJiraTicketTool, searchJiraTool],
      config: { temperature: 0.3 }
    });
    
    let finalResponseText = responseText;
    let actionUrl: string | undefined;

    if (toolRequest) {
      const toolResponse = await toolRequest.run();
      
      if (toolRequest.tool === 'createJiraTicket') {
        const ticketDetails = toolResponse.result as Awaited<ReturnType<typeof createTicketFromPrompt>>;
        const getIssueTypeId = (typeName: string) => {
            switch (typeName?.toLowerCase()) {
                case 'story': return '10001';
                case 'bug': return '10004';
                case 'epic': return '10000';
                case 'task': default: return '10002';
            }
        }
        const getPriorityId = (priorityName?: string) => {
            switch (priorityName?.toLowerCase()) {
                case 'highest': return '1';
                case 'high': return '2';
                case 'medium': return '3';
                case 'low': return '4';
                case 'lowest': return '5';
                default: return '3';
            }
        }
        const { JIRA_URL } = credentials;
        if (!JIRA_URL) {
             finalResponseText = "I can't open Jira because the base URL isn't set up on the server.";
        } else {
            const createUrl = new URL(`${JIRA_URL}/secure/CreateIssueDetails!init.jspa`);
            createUrl.searchParams.set('projectKey', ticketDetails.projectKey);
            createUrl.searchParams.set('issuetype', getIssueTypeId(ticketDetails.issueType));
            createUrl.searchParams.set('summary', ticketDetails.summary);
            createUrl.searchParams.set('description', ticketDetails.description);
            if (ticketDetails.priority) {
                createUrl.searchParams.set('priority', getPriorityId(ticketDetails.priority));
            }
            if (ticketDetails.assignee) {
                createUrl.searchParams.set('assignee', ticketDetails.assignee === 'me' ? '' : ticketDetails.assignee);
            }
            
            actionUrl = createUrl.toString();
            finalResponseText = `I've prepared a new ${ticketDetails.issueType} for you titled "${ticketDetails.summary}". I can open it in Jira for you to review. Just say 'yes' to proceed.`
        }

      } else if (toolRequest.tool === 'searchJira') {
        const issues = toolResponse.result as Awaited<ReturnType<typeof searchJiraTool>>;
        const { text: summaryText } = await ai.generate({
            prompt: `Summarize the following Jira search results for the user. If there are no results, say so. If there are a few, list them. If there are many, list the first few. Results: ${JSON.stringify(issues)}`
        });
        finalResponseText = summaryText;
      }
    }

    if (!finalResponseText) {
      finalResponseText = "I'm not sure how to respond to that. Can you try again?";
    }
    
    const ttsResult = await textToSpeech(finalResponseText);

    return {
      text: finalResponseText,
      audio: ttsResult.error ? undefined : ttsResult.audio,
      actionUrl: actionUrl,
    };
  }
);


// Exported main function
export async function voiceAssistant(input: VoiceAssistantInput): Promise<VoiceAssistantOutput> {
  return voiceAssistantFlow(input);
}
