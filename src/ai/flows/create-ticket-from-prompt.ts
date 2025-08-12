'use server';

/**
 * @fileOverview Creates Jira ticket details from a plain English prompt.
 * 
 * - createTicketFromPrompt - A function that handles the parsing process.
 * - CreateTicketFromPromptInput - The input type for the createTicketFromPrompt function.
 * - CreateTicketFromPromptOutput - The return type for the createTicketFromPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CreateTicketFromPromptInputSchema = z.object({
  prompt: z.string().describe('The plain English prompt for creating a Jira ticket.'),
});
export type CreateTicketFromPromptInput = z.infer<typeof CreateTicketFromPromptInputSchema>;

const CreateTicketFromPromptOutputSchema = z.object({
  projectKey: z.string().describe('The project key, which is usually an uppercase abbreviation (e.g., PHOENIX, JIRA).'),
  summary: z.string().describe('A concise, one-line summary of the ticket.'),
  description: z.string().describe('A detailed description of the ticket, which can be in markdown format. This should elaborate on the summary and include any details like sub-tasks, story points, or assignees.'),
  issueType: z.string().describe('The type of issue, such as "Bug", "Story", "Task", or "Epic".'),
  priority: z.string().optional().describe('The priority of the ticket, such as "High", "Medium", or "Low".'),
  assignee: z.string().optional().describe('The username or name of the person to assign the ticket to. If "me" is used, pass "me".'),
  storyPoints: z.number().optional().describe('The story point estimate for the ticket.'),
  subTasks: z.array(z.string()).optional().describe('A list of sub-task summaries.'),
});
export type CreateTicketFromPromptOutput = z.infer<typeof CreateTicketFromPromptOutputSchema>;

const prompt = ai.definePrompt({
  name: 'createTicketFromPrompt',
  input: {schema: CreateTicketFromPromptInputSchema},
  output: {schema: CreateTicketFromPromptOutputSchema},
  prompt: `You are an expert at understanding user requests and creating structured Jira ticket data. Analyze the following prompt and extract the necessary information.

User Prompt:
"{{{prompt}}}"

**Instructions:**

1.  **Identify the Project Key:** The project key is a short, uppercase code (e.g., "PROJ", "PHOENIX"). If the user mentions a project name, infer its most likely key. If no project is mentioned, try to extract it from the ticket name if it follows a format like 'KEY-123'.
2.  **Identify the Issue Type:** Determine the type of issue from the prompt. Common types are "Bug", "Story", "Task", and "Epic". Default to "Task" if not specified.
3.  **Create a Summary:** Write a clear and concise one-sentence summary for the ticket title.
4.  **Generate a Description:** Create a detailed description based on the user's prompt. If the prompt is simple, elaborate on it to create a useful description. Use markdown for formatting.
5.  **Extract Additional Fields:** Identify and extract the following if they are mentioned:
    - 'priority': (e.g., High, Medium, Low)
    - 'assignee': If the user says "assign to me" or mentions a name. Use "me" for the former.
    - 'storyPoints': A numerical value for story points.
    - 'subTasks': A list of any sub-tasks requested.
6.  **Synthesize Description:** Combine the user's core request with any extracted fields (like story points or sub-tasks) into the final description field. This is important because not all fields can be set automatically. Make sure the description is comprehensive. For example, if sub-tasks are mentioned, list them under a 'Sub-tasks:' heading in the description. If story points are mentioned, add a line like 'Story Points: 2'.

**Example 1:**
*Prompt:* "Create a bug in the Phoenix project. The login button is not working on the main page. It just spins forever when you click it."
*Output:*
{
"projectKey": "PHOENIX",
"issueType": "Bug",
"summary": "Login button is unresponsive on the main page",
"description": "When a user clicks the login button on the main page, it enters a loading state (spins) but never completes the login action or shows an error message. This prevents users from accessing the application."
}

**Example 2:**
*Prompt:* "Create a ticket name Rit-Test as Task with medium priority & wit two sub tasks (1 & 2), give story points 2 also assign to me."
*Output:*
{
"projectKey": "RIT",
"issueType": "Task",
"summary": "Rit-Test",
"description": "Create a new task 'Rit-Test'.\\n\\n**Details:**\\n- Priority: Medium\\n- Story Points: 2\\n- Assignee: me\\n\\n**Sub-tasks:**\\n- 1\\n- 2",
"priority": "Medium",
"assignee": "me",
"storyPoints": 2,
"subTasks": ["1", "2"]
}

Now, generate the structured data for the user's prompt.`,
});

const createTicketFromPromptFlow = ai.defineFlow(
  {
    name: 'createTicketFromPromptFlow',
    inputSchema: CreateTicketFromPromptInputSchema,
    outputSchema: CreateTicketFromPromptOutputSchema,
  },
  async (input) => {
    // Gracefully handle missing or placeholder API keys to prevent crashes.
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY.includes("YOUR_API_KEY")) {
        return {
            projectKey: 'PROJ',
            summary: 'Sample Ticket - Invalid API Key',
            description: `This is a sample ticket generated because a valid API key was not provided. The original prompt was: "${input.prompt}"`,
            issueType: 'Task',
        };
    }
    const {output} = await prompt(input);
    return output!;
  }
);


export async function createTicketFromPrompt(input: CreateTicketFromPromptInput): Promise<CreateTicketFromPromptOutput> {
  return createTicketFromPromptFlow(input);
}
