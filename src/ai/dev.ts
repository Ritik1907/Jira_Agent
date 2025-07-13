import {config} from 'dotenv';
config({path: '.env'});

import '@/ai/flows/english-to-jql.ts';
import '@/ai/flows/jql-to-english.ts';
import '@/ai/flows/create-bulk-action-plan.ts';
import '@/ai/flows/create-ticket-from-prompt.ts';
import '@/ai/flows/check-figma-file.ts';
