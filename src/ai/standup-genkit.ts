
'use server';

import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

// This is a separate Genkit instance specifically for the standup agent.
// It allows for using a different API key or endpoint for this feature.
export const standupAi = genkit({
  plugins: [googleAI({
    apiKey: process.env.STANDUP_GEMINI_API_KEY, // Uses the specific key for standup
    apiEndpoint: process.env.STANDUP_GEMINI_API_ENDPOINT, // Optional: Uses a specific endpoint
  })],
  model: 'googleai/gemini-1.5-flash',
});
