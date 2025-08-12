
'use server';

import type { JiraIssue } from "./types";

interface SearchJiraParams {
  jql: string;
  jiraUrl: string;
  jiraEmail: string;
  jiraApiToken: string;
}

interface BulkUpdateParams {
    issueKeys: string[];
    targetStatus: string;
    jiraUrl: string;
    jiraEmail: string;
    jiraApiToken: string;
}

interface AddCommentParams {
    issueKey: string;
    commentBody: string;
    jiraUrl: string;
    jiraEmail: string;
    jiraApiToken: string;
}

interface Transition {
    id: string;
    name: string;
}

const PREDEFINED_TRANSITION_IDS: Record<string, string> = {
    'to do': '11',
    'in progress': '21',
    'in review': '31',
    'done': '41',
};


export async function searchJira(params: SearchJiraParams): Promise<JiraIssue[] | { error: string }> {
  const { jql, jiraUrl, jiraEmail, jiraApiToken } = params;

  if (!jiraUrl || !jiraEmail || !jiraApiToken) {
    return { error: "Jira configuration is missing in the sidebar." };
  }
  
  const endpoint = new URL(`/rest/api/3/search`, jiraUrl).toString();

  const headers = new Headers();
  headers.append('Content-Type', 'application/json');
  headers.append('Accept', 'application/json');
  headers.append(
    'Authorization',
    `Basic ${Buffer.from(`${jiraEmail}:${jiraApiToken}`).toString('base64')}`
  );

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        jql: jql,
        fields: ["summary", "status", "assignee", "priority"],
        maxResults: 100,
      }),
    });

    if (!response.ok) {
        const errorText = await response.text();
        let errorMessage = `Jira API request failed with status ${response.status}.`;
        try {
            // Jira often returns error messages in a specific JSON format
            const errorJson = JSON.parse(errorText);
            if (errorJson.errorMessages && errorJson.errorMessages.length > 0) {
                errorMessage += ` Details: ${errorJson.errorMessages.join(' ')}`;
            } else {
                 errorMessage += ` Response: ${errorText}`;
            }
        } catch (e) {
            // If parsing fails, just use the raw text
            errorMessage += ` Raw response: ${errorText}`;
        }
        console.error("Jira API Error:", errorText);
        return { error: errorMessage };
    }

    const data = await response.json();
    
    return data.issues.map((issue: any) => ({
      key: issue.key,
      summary: issue.fields.summary,
      status: issue.fields.status.name,
      assignee: issue.fields.assignee, // Pass the whole assignee object
      priority: issue.fields.priority ? issue.fields.priority.name : "None",
    }));

  } catch (error) {
    console.error('Failed to fetch from Jira:', error);
    if (error instanceof Error) {
        return { error: error.message };
    }
    return { error: 'An unknown error occurred while fetching from Jira.' };
  }
}


export async function bulkUpdateJiraIssues(params: BulkUpdateParams): Promise<{ successCount: number; errors: {key: string, error: string}[] }> {
    const { issueKeys, targetStatus, jiraUrl, jiraEmail, jiraApiToken } = params;

    if (!jiraUrl || !jiraEmail || !jiraApiToken) {
        return { successCount: 0, errors: issueKeys.map(key => ({ key, error: "Jira configuration is missing." })) };
    }

    const headers = new Headers();
    headers.append('Content-Type', 'application/json');
    headers.append('Accept', 'application/json');
    headers.append(
        'Authorization',
        `Basic ${Buffer.from(`${jiraEmail}:${jiraApiToken}`).toString('base64')}`
    );

    let successCount = 0;
    const errors: {key: string, error: string}[] = [];

    const predefinedTransitionId = PREDEFINED_TRANSITION_IDS[targetStatus.toLowerCase()];

    for (const issueKey of issueKeys) {
        try {
            let transitionId = predefinedTransitionId;

            // If the status is not in our predefined map, fetch transitions dynamically
            if (!transitionId) {
                const getTransitionsUrl = new URL(`/rest/api/3/issue/${issueKey}/transitions`, jiraUrl).toString();
                const transitionsResponse = await fetch(getTransitionsUrl, { headers });

                if (!transitionsResponse.ok) {
                    const errorText = await transitionsResponse.text();
                    errors.push({ key: issueKey, error: `Could not fetch transitions: ${errorText}` });
                    continue;
                }
                
                const { transitions } = await transitionsResponse.json() as { transitions: Transition[] };
                const targetTransition = transitions.find(t => t.name.toLowerCase() === targetStatus.toLowerCase());

                if (!targetTransition) {
                    errors.push({ key: issueKey, error: `Status "${targetStatus}" is not an available transition.` });
                    continue;
                }
                transitionId = targetTransition.id;
            }

            // Perform the transition
            const postTransitionUrl = new URL(`/rest/api/3/issue/${issueKey}/transitions`, jiraUrl).toString();
            const transitionResponse = await fetch(postTransitionUrl, {
                method: 'POST',
                headers,
                body: JSON.stringify({
                    transition: {
                        id: transitionId
                    }
                })
            });

            if (transitionResponse.ok) {
                successCount++;
            } else {
                const errorText = await transitionResponse.text();
                errors.push({ key: issueKey, error: `Failed to transition: ${errorText}` });
            }

        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "An unknown error occurred";
            errors.push({ key: issueKey, error: errorMessage });
        }
    }

    return { successCount, errors };
}

export async function addJiraComment(params: AddCommentParams): Promise<{ success: boolean; error?: string }> {
    const { issueKey, commentBody, jiraUrl, jiraEmail, jiraApiToken } = params;

    if (!jiraUrl || !jiraEmail || !jiraApiToken) {
        return { success: false, error: "Jira configuration is missing." };
    }

    const endpoint = new URL(`/rest/api/3/issue/${issueKey}/comment`, jiraUrl).toString();
    const headers = {
        'Authorization': `Basic ${Buffer.from(`${jiraEmail}:${jiraApiToken}`).toString('base64')}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    };
    
    const body = {
        body: {
            type: "doc",
            version: 1,
            content: [{
                type: "paragraph",
                content: [{
                    type: "text",
                    text: commentBody,
                }],
            }],
        },
    };

    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers,
            body: JSON.stringify(body),
        });

        if (response.ok) {
            return { success: true };
        } else {
            const errorText = await response.text();
            console.error("Jira API Error (addComment):", errorText);
            return { success: false, error: `API request failed: ${errorText}` };
        }
    } catch (error) {
        const message = error instanceof Error ? error.message : "An unknown error occurred.";
        console.error('Failed to add Jira comment:', error);
        return { success: false, error: message };
    }
}
