'use server';

import { augmentChatResponse } from '@/ai/flows/augment-chat-responses';

export async function getAiResponse(userInput: string): Promise<string> {
  if (!userInput) {
    return 'Please provide a message.';
  }

  try {
    const response = await augmentChatResponse({
      query: userInput,
      originalResponse: 'I am Sage Chat, an AI assistant.',
    });
    return response.augmentedResponse;
  } catch (error) {
    console.error('Error getting AI response:', error);
    return 'Sorry, I encountered an error. Please try again.';
  }
}
