
'use server';

/**
 * @fileOverview A flow to fetch all standup updates from a Google Sheet via a Google Apps Script webhook.
 * 
 * - getStandupSummary - Handles fetching the data.
 * - GetStandupSummaryOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import credentials from '@/lib/google-apps-script-credentials.json';

// Schemas
const StandupEntrySchema = z.object({
  date: z.string(),
  name: z.string(),
  update: z.string(),
  blocker: z.string(),
  mentionedKeys: z.string().optional(),
});
export type StandupEntry = z.infer<typeof StandupEntrySchema>;

const GetStandupSummaryOutputSchema = z.object({
  summary: z.array(StandupEntrySchema),
  error: z.string().optional(),
});
export type GetStandupSummaryOutput = z.infer<typeof GetStandupSummaryOutputSchema>;

const getStandupSummaryFlow = ai.defineFlow(
  {
    name: 'getStandupSummaryFlow',
    outputSchema: GetStandupSummaryOutputSchema,
  },
  async () => {
    const { APPS_SCRIPT_URL } = credentials;
    if (!APPS_SCRIPT_URL) {
      return {
        summary: [],
        error: 'Google Apps Script URL is not configured on the server.',
      };
    }

    try {
      // The Google Apps Script GET request should return all the data.
      const response = await fetch(APPS_SCRIPT_URL, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        redirect: 'follow',
      });

      if (response.ok) {
        const data = await response.json();
        // Assuming the Apps Script returns an array of objects matching StandupEntrySchema
        return { summary: data };
      } else {
        const errorText = await response.text();
        return {
          summary: [],
          error: `Failed to fetch data from Google Sheet. Status: ${response.status}. Details: ${errorText}`,
        };
      }
    } catch (e) {
      const error = e instanceof Error ? e.message : 'An unknown error occurred.';
      console.error("Error fetching from Google Sheet:", e);
      return {
        summary: [],
        error: `An exception occurred: ${error}`,
      };
    }
  }
);

export async function getStandupSummary(): Promise<GetStandupSummaryOutput> {
  return getStandupSummaryFlow();
}
