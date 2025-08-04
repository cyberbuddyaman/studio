import { config } from 'dotenv';
config();

import '@/ai/flows/augment-chat-responses.ts';
import '@/ai/flows/summarize-chat-history.ts';
import '@/ai/flows/generate-chat-starter-message.ts';