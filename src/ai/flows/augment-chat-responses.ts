'use server';

/**
 * @fileOverview An AI agent that augments chat responses with relevant information from external sources to improve relevance and accuracy.
 *
 * - augmentChatResponse - A function that augments a chat response.
 * - AugmentChatResponseInput - The input type for the augmentChatResponse function.
 * - AugmentChatResponseOutput - The return type for the augmentChatResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AugmentChatResponseInputSchema = z.object({
  query: z.string().describe('The user query.'),
  originalResponse: z.string().describe('The original response from the chatbot.'),
});
export type AugmentChatResponseInput = z.infer<typeof AugmentChatResponseInputSchema>;

const AugmentChatResponseOutputSchema = z.object({
  augmentedResponse: z.string().describe('The augmented response with additional information.'),
});
export type AugmentChatResponseOutput = z.infer<typeof AugmentChatResponseOutputSchema>;

export async function augmentChatResponse(input: AugmentChatResponseInput): Promise<AugmentChatResponseOutput> {
  return augmentChatResponseFlow(input);
}

const augmentChatResponsePrompt = ai.definePrompt({
  name: 'augmentChatResponsePrompt',
  input: {schema: AugmentChatResponseInputSchema},
  output: {schema: AugmentChatResponseOutputSchema},
  prompt: `You are an AI chatbot tasked with augmenting your original responses with relevant information from external sources to improve relevance and accuracy.\n\nOriginal Response: {{{originalResponse}}}\n\nUser Query: {{{query}}}\n\nAugmented Response:`,
});

const augmentChatResponseFlow = ai.defineFlow(
  {
    name: 'augmentChatResponseFlow',
    inputSchema: AugmentChatResponseInputSchema,
    outputSchema: AugmentChatResponseOutputSchema,
  },
  async input => {
    const {output} = await augmentChatResponsePrompt(input);
    return output!;
  }
);
