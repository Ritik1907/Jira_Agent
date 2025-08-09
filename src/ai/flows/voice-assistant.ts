
'use server';
/**
 * @fileOverview A voice assistant flow that can use tools to perform actions.
 *
 * - voiceAssistant - A function that takes text, gets a response, and converts it to audio.
 * - VoiceAssistantInput - The input type for the voiceAssistant function.
 * - VoiceAssistantOutput - The return type for the voiceAssistant function.
 */

import { ai, runner } from '@/ai/genkit';
import { z } from 'zod';
import wav from 'wav';
import { googleAI } from '@genkit-ai/googleai';
import { createTicketFromPrompt } from './create-ticket-from-prompt';
import { searchJira } from '@/lib/actions';
import credentials from '@/lib/figma-jira-credentials.json';
import { englishToJqlConversion } from './english-to-jql';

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
  audio: z.string().describe("The audio response as a data URI (e.g., 'data:audio/wav;base64,...')."),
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
            // These are provided at runtime by the flow, not by the LLM
            jiraUrl: z.string(),
            jiraEmail: z.string(),
            jiraApiToken: z.string(),
        }),
        outputSchema: z.array(z.object({
            key: z.string(),
            summary: z.string(),
        })),
    },
    async ({ query, jiraUrl, jiraEmail, jiraApiToken }) => {
        const { jqlQuery } = await englishToJqlConversion({ englishQuery: query });
        const results = await searchJira({
            jql: jqlQuery,
            jiraUrl,
            jiraEmail,
            jiraApiToken,
        });
        if ('error' in results) {
            // Let the LLM handle the error response
            return [{ key: 'ERROR', summary: `Jira search failed: ${results.error}` }];
        }
        return results.map(issue => ({ key: issue.key, summary: issue.summary }));
    }
);
// #endregion


// Helper to convert raw PCM audio buffer to a Base64 encoded WAV file
async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    const bufs: any[] = [];
    writer.on('error', reject);
    writer.on('data', (d) => {
      bufs.push(d);
    });
    writer.on('end', () => {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

// Main Voice Assistant Flow
const voiceAssistantFlow = ai.defineFlow(
  {
    name: 'voiceAssistantFlow',
    inputSchema: VoiceAssistantInputSchema,
    outputSchema: VoiceAssistantOutputSchema,
  },
  async ({ query, jiraUrl, jiraEmail, jiraApiToken }) => {
    
    // The tools available to the AI for this flow
    const tools = [createJiraTicketTool, searchJiraTool];

    const runner = ai.prompt(
        `You are a helpful voice assistant. Your response will be read aloud, so keep it concise and conversational.
        User's query: "${query}"`,
        {
            model: googleAI.model('gemini-1.5-flash'),
            tools,
            config: { temperature: 0.3 }
        }
    );

    let response = await runner();
    let responseText = '';
    let actionUrl: string | undefined;

    // This loop handles the tool-calling logic
    while (response.isToolRequest()) {
        const toolRequest = response.toolRequest!;
        let toolResult;

        if (toolRequest.tool === 'createJiraTicket') {
             toolResult = await createJiraTicketTool.run(toolRequest.input);
             const ticketDetails = toolResult as z.infer<typeof createJiraTicketTool.outputSchema>;
            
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

        } else if (toolRequest.tool === 'searchJira') {
             if (!jiraUrl || !jiraEmail || !jiraApiToken) {
                 // The LLM will now respond to this.
                 response = await runner(
                     'Tell the user you need their Jira credentials (email, API token, and instance URL) to perform the search.'
                 );
                 break;
             } else {
                 // Inject credentials into the tool call
                 const toolInputWithCreds = { 
                     ...toolRequest.input, 
                     jiraUrl, 
                     jiraEmail, 
                     jiraApiToken 
                 };
                 toolResult = await searchJiraTool.run(toolInputWithCreds);
                 
                 const issues = toolResult as z.infer<typeof searchJiraTool.outputSchema>;
                 if (issues.length === 0) {
                     responseText = "I couldn't find any issues matching your search.";
                 } else if (issues.length === 1) {
                     responseText = `I found one issue: ${issues[0].key}, ${issues[0].summary}.`;
                 } else {
                     responseText = `I found ${issues.length} issues. The first few are: ${issues.slice(0, 3).map(i => i.key).join(', ')}.`;
                 }
             }
        }
        // If we handled a tool, break the loop as we have our text.
        if (responseText) {
            break;
        }
    }
    
    // If there was no tool call, get the text from the response
    if (!responseText) {
        responseText = response.text;
    }

    if (!responseText) {
      throw new Error('No text response was generated.');
    }

    // Convert the final text response to speech.
    const { media } = await ai.generate({
      model: googleAI.model('gemini-2.5-flash-preview-tts'),
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Algenib' },
          },
        },
      },
      prompt: responseText,
    });

    if (!media || !media.url) {
      throw new Error('No audio media was returned from the TTS model.');
    }

    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    const wavBase64 = await toWav(audioBuffer);

    return {
      text: responseText,
      audio: `data:audio/wav;base64,${wavBase64}`,
      actionUrl: actionUrl,
    };
  }
);
