"use client";

import { useCallback, useState } from "react";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

interface ChatResponse {
  answer?: string;
  error?: string;
}

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(
    async (query: string) => {
      const trimmedQuery = query.trim();
      if (!trimmedQuery || isLoading) return;

      const userMessage: ChatMessage = {
        id: `user-${Date.now()}`,
        role: "user",
        content: trimmedQuery,
        timestamp: Date.now(),
      };

      setMessages((current) => [...current, userMessage]);
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            query: trimmedQuery,
            conversationHistory: messages.slice(-4).map(({ role, content }) => ({
              role,
              content,
            })),
          }),
        });

        const data = (await response.json().catch(() => ({}))) as ChatResponse;

        if (!response.ok) {
          throw new Error(data.error || `Chat request failed (${response.status})`);
        }
        if (!data.answer) {
          throw new Error("The assistant returned an empty response");
        }

        setMessages((current) => [
          ...current,
          {
            id: `assistant-${Date.now()}`,
            role: "assistant",
            content: data.answer as string,
            timestamp: Date.now(),
          },
        ]);
      } catch (requestError) {
        const message =
          requestError instanceof Error ? requestError.message : "An unexpected error occurred";

        setError(message);
        setMessages((current) => [
          ...current,
          {
            id: `error-${Date.now()}`,
            role: "assistant",
            content: `Sorry, I encountered an error: ${message}. Please try again.`,
            timestamp: Date.now(),
          },
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading, messages],
  );

  const clearMessages = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return { messages, isLoading, error, sendMessage, clearMessages };
}
