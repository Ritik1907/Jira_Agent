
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

// Exported main function
export async function voiceAssistant(input: VoiceAssistantInput): Promise<VoiceAssistantOutput> {
  return voiceAssistantFlow(input);
}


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
    
    const llm = ai.prompt(
        `You are a helpful voice assistant. Your response will be read aloud, so keep it concise and conversational.
        User's query: "${query}"`,
        {
            model: googleAI.model('gemini-1.5-flash'),
            tools: [createJiraTicketTool, searchJiraTool],
            config: { temperature: 0.3 }
        }
    );

    const llmResponse = await llm.run(input);
    let responseText = '';
    let actionUrl: string | undefined;
    
    if (llmResponse.toolRequest) {
        if (llmResponse.toolRequest.tool === 'createJiraTicket') {
             const ticketDetails = await createJiraTicketTool.run(llmResponse.toolRequest.input);
            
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
                 responseText = "I can't open Jira because the base URL isn't set up on the server.";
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
                responseText = `I've prepared a new ${ticketDetails.issueType} for you titled "${ticketDetails.summary}". I can open it in Jira for you to review. Just say 'yes' to proceed.`
            }

        } else if (llmResponse.toolRequest.tool === 'searchJira') {
             if (!jiraUrl || !jiraEmail || !jiraApiToken) {
                 const finalResponse = await llm.run({
                    context: llmResponse.toolRequest.history(),
                    prompt: 'The user has not provided their Jira credentials (email, API token, or instance URL). Politely inform them that you need this information to perform the search.'
                 });
                 responseText = finalResponse.text;
             } else {
                 const issues = await searchJiraTool.run({
                    ...llmResponse.toolRequest.input,
                    jiraUrl,
                    jiraEmail,
                    jiraApiToken
                 });
                 const finalResponse = await llm.run({
                    context: [
                      ...llmResponse.toolRequest.history(),
                      { toolResult: { tool: 'searchJira', result: issues } }
                    ],
                    prompt: 'Summarize the search results for the user. If there are no results, say so. If there are a few, list them. If there are many, list the first few.'
                 });
                 responseText = finalResponse.text;
             }
        }
    } else {
        responseText = llmResponse.text;
    }

    if (!responseText) {
      responseText = "I'm not sure how to respond to that. Can you try again?";
    }
    
    const ttsResult = await textToSpeech(responseText);

    return {
      text: responseText,
      audio: ttsResult.audio,
      actionUrl: actionUrl,
    };
  }
);
