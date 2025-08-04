'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating a starter message for new users of the chatbot.
 *
 * The flow takes no input and returns a string containing an engaging starter message.
 * This message is designed to help new users understand the chatbot's capabilities and encourage them to start using it.
 *
 * @exports {generateChatStarterMessage} - The function to generate the chat starter message.
 * @exports {GenerateChatStarterMessageOutput} - The output type for the generateChatStarterMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateChatStarterMessageOutputSchema = z.object({
  message: z.string().describe('An engaging starter message for new users.'),
});
export type GenerateChatStarterMessageOutput = z.infer<typeof GenerateChatStarterMessageOutputSchema>;

export async function generateChatStarterMessage(): Promise<string> {
  const result = await generateChatStarterMessageFlow({});
  return result.message;
}

const prompt = ai.definePrompt({
  name: 'generateChatStarterMessagePrompt',
  output: {schema: GenerateChatStarterMessageOutputSchema},
  prompt: `You are an AI chatbot welcoming a new user. Generate an engaging starter message to help the user understand your capabilities and encourage them to start using you effectively. The message should be concise and friendly.`,
});

const generateChatStarterMessageFlow = ai.defineFlow(
  {
    name: 'generateChatStarterMessageFlow',
    outputSchema: GenerateChatStarterMessageOutputSchema,
  },
  async () => {
    const {output} = await prompt({});
    return output!;
  }
);
