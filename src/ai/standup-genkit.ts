
'use server';

import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

// This is a separate Genkit instance specifically for the standup agent.
// It allows for using a different API key or endpoint for this feature.
// It will use the specific key if provided, otherwise it will fall back to the default key.
export const standupAi = genkit({
  plugins: [googleAI({
    apiKey: process.env.STANDUP_GEMINI_API_KEY || process.env.GEMINI_API_KEY, 
    apiEndpoint: process.env.STANDUP_GEMINI_API_ENDPOINT,
  })],
  model: 'googleai/gemini-1.5-flash',
});
