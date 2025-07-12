
'use server';

import type { JiraIssue } from "./types";

interface SearchJiraParams {
  jql: string;
  jiraUrl: string;
  jiraEmail: string;
  jiraApiToken: string;
}

export async function searchJira(params: SearchJiraParams): Promise<JiraIssue[] | { error: string }> {
  const { jql, jiraUrl, jiraEmail, jiraApiToken } = params;

  if (!jiraUrl || !jiraEmail || !jiraApiToken) {
    return { error: "Jira configuration is missing." };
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
        const errorData = await response.text();
        console.error("Jira API Error:", errorData);
        return { error: `Jira API request failed with status ${response.status}. Check console for details.` };
    }

    const data = await response.json();
    
    return data.issues.map((issue: any) => ({
      key: issue.key,
      summary: issue.fields.summary,
      status: issue.fields.status.name,
      assignee: issue.fields.assignee ? issue.fields.assignee.displayName : "Unassigned",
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
