
'use server';

/**
 * @fileOverview A flow to send a structured standup update to a Google Sheet via a Google Apps Script webhook.
 * 
 * - addStandupUpdateToSheet - Handles sending the data.
 * - AddStandupUpdateToSheetInput - The input type for the function.
 * - AddStandupUpdateToSheetOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import credentials from '@/lib/google-apps-script-credentials.json';

// Schemas
const AddStandupUpdateToSheetInputSchema = z.object({
  name: z.string().describe('The name of the participant.'),
  update: z.string().describe('The summary of their update.'),
  blocker: z.string().describe("Any blockers they mentioned. Should be 'None' if no blockers are mentioned."),
});
export type AddStandupUpdateToSheetInput = z.infer<typeof AddStandupUpdateToSheetInputSchema>;

const AddStandupUpdateToSheetOutputSchema = z.object({
  success: z.boolean(),
  message: z.string(),
});
export type AddStandupUpdateToSheetOutput = z.infer<typeof AddStandupUpdateToSheetOutputSchema>;


const addStandupUpdateToSheetFlow = ai.defineFlow(
  {
    name: 'addStandupUpdateToSheetFlow',
    inputSchema: AddStandupUpdateToSheetInputSchema,
    outputSchema: AddStandupUpdateToSheetOutputSchema,
  },
  async (input) => {
    const { APPS_SCRIPT_URL } = credentials;
    if (!APPS_SCRIPT_URL) {
      return {
        success: false,
        message: 'Google Apps Script URL is not configured on the server.',
      };
    }

    try {
      // The Google Apps Script expects a POST request with a specific payload structure.
      const response = await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          date: new Date().toLocaleDateString('en-CA'), // YYYY-MM-DD format
          name: input.name,
          update: input.update,
          blocker: input.blocker,
        }),
        // Google Apps Script can sometimes be slow to respond, but for a "fire and forget" webhook, we don't need a complex redirect/caching strategy.
        redirect: 'follow', 
      });

      if (response.ok) {
        // It's common for Apps Script webhooks to return a redirect, even on success.
        // The final response after the redirect is what we check.
        // A successful post to the script often returns a simple JSON success message.
        const result = await response.json();
        if (result.status === 'success') {
          return {
            success: true,
            message: `Successfully added update for ${input.name} to the Google Sheet.`,
          };
        } else {
           return {
            success: false,
            message: `Apps Script reported an error: ${result.message}`,
          };
        }
      } else {
        const errorText = await response.text();
        return {
          success: false,
          message: `Failed to send data to Google Sheet. Status: ${response.status}. Details: ${errorText}`,
        };
      }
    } catch (e) {
      const error = e instanceof Error ? e.message : 'An unknown error occurred.';
      console.error("Error sending to Google Sheet:", e);
      return {
        success: false,
        message: `An exception occurred: ${error}`,
      };
    }
  }
);


export async function addStandupUpdateToSheet(input: AddStandupUpdateToSheetInput): Promise<AddStandupUpdateToSheetOutput> {
  return addStandupUpdateToSheetFlow(input);
}
