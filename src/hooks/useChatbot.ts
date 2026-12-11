import axios from 'axios';
import { useCallback, useState } from 'react';

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  createdAt: Date;
}

export const useChatBot = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = useCallback(async (message: string) => {
    const trimmedMessage = message.trim();
    if (!trimmedMessage || isLoading) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      text: trimmedMessage,
      sender: 'user',
      createdAt: new Date(),
    };
    setMessages((currentMessages) => [...currentMessages, userMessage]);
    setIsLoading(true);

    try {
      const apiKey = import.meta.env.VITE_OPENAI_API_KEY as string | undefined;
      if (!apiKey) {
        await new Promise((resolve) => window.setTimeout(resolve, 550));
        const demoText = getDemoResponse(trimmedMessage);
        setMessages((currentMessages) => [
          ...currentMessages,
          {
            id: crypto.randomUUID(),
            text: demoText,
            sender: 'bot',
            createdAt: new Date(),
          },
        ]);
        return;
      }

      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-4o-mini',
          messages: [...messages, userMessage].map((item) => ({
            role: item.sender === 'user' ? 'user' : 'assistant',
            content: item.text,
          })),
        },
        {
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
        },
      );
      const botMessage =
        response.data.choices?.[0]?.message?.content ??
        'I could not generate a response. Please try again.';
      setMessages((currentMessages) => [
        ...currentMessages,
        {
          id: crypto.randomUUID(),
          text: botMessage,
          sender: 'bot',
          createdAt: new Date(),
        },
      ]);
    } catch (error) {
      console.error('Error fetching AI response: ', error);
      const errorMessage =
        axios.isAxiosError(error) && error.response?.status === 429
          ? 'The service is currently rate-limited. Please try again shortly.'
          : 'Something went wrong while contacting the assistant. Please try again.';

      setMessages((currentMessages) => [
        ...currentMessages,
        {
          id: crypto.randomUUID(),
          text: errorMessage,
          sender: 'bot',
          createdAt: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, messages]);

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  return { messages, isLoading, sendMessage, clearMessages };
};

function getDemoResponse(message: string) {
  const normalized = message.toLowerCase();

  if (normalized.includes('hello') || normalized.includes('hi')) {
    return 'Hello! I am your portfolio demo assistant. Add an OpenAI API key locally to enable live responses.';
  }
  if (normalized.includes('react') || normalized.includes('typescript')) {
    return 'This project uses React, TypeScript, and Vite. It demonstrates typed state, reusable hooks, Markdown rendering, loading states, and a responsive interface.';
  }
  if (normalized.includes('project') || normalized.includes('portfolio')) {
    return 'A strong portfolio project should communicate the problem, your technical choices, and the outcome. This app is a good foundation for showcasing AI integration and polished UI.';
  }

  return 'Thanks for the message! This is demo mode, so I am using a sample response. Configure a local API key to connect the chat to OpenAI.';
}
