import { generateChatStarterMessage } from '@/ai/flows/generate-chat-starter-message';
import { ChatContainer } from '@/components/chat/chat-container';
import { MainLayout } from '@/components/main-layout';
import type { Message } from '@/lib/types';
import { nanoid } from 'nanoid';

export default async function Home() {
  const starterMessage = await generateChatStarterMessage();
  const initialMessages: Message[] = [
    {
      id: nanoid(),
      role: 'assistant',
      content: starterMessage,
    },
  ];

  return (
    <MainLayout>
      <ChatContainer initialMessages={initialMessages} />
    </MainLayout>
  );
}
