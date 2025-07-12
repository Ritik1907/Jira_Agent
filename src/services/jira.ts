'use server';

import type { GetTicketDetailsInput } from "@/ai/flows/get-ticket-details-flow";

export async function getTicketDetails(input: GetTicketDetailsInput) {
    const { issueKey, jiraUrl, jiraEmail, jiraApiToken } = input;

    const url = new URL(`${jiraUrl}/rest/api/3/issue/${issueKey}`);

    const authToken = Buffer.from(
        `${jiraEmail}:${jiraApiToken}`
    ).toString('base64');

    const response = await fetch(url, {
        method: 'GET',
        headers: {
            'Authorization': `Basic ${authToken}`,
            'Accept': 'application/json',
        },
    });

    if (!response.ok) {
        const errorBody = await response.text();
        console.error("Jira API Error:", errorBody);
        if (response.status === 401) {
            throw new Error('Authentication failed. Please check your Jira email and API token.');
        }
        if (response.status === 404) {
            throw new Error(`Ticket with key "${issueKey}" not found.`);
        }
        throw new Error(`Failed to fetch ticket details. Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
}
