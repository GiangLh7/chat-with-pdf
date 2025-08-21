'use client';

import { useEffect, useRef, useState } from "react";
import { DefaultChatTransport, UIMessage } from "ai";
import { useChat } from '@ai-sdk/react'
import { ChatBubble } from "./chat-bubble";
import { Input } from "./input";
import { Button } from "./button";
import { Loader2, Send } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

type Props = {
  chatId: number;
};

function ChatComponent({ chatId }: Props) {
  const messagesContainerRef = useRef<HTMLDivElement>(undefined);
  const { data } = useQuery({
    queryKey: ['chat', chatId],
    queryFn: async () => {
      const response = await axios.get<UIMessage[]>(`/api/chat/${chatId}/messages`);
      return response.data;
    }
  });
  const { messages, sendMessage, status, setMessages } = useChat({
    transport: new DefaultChatTransport({
      api: '/api/chat',
      body: {
        chatId
      },
    }),
  });
  const [input, setInput] = useState('');

  useEffect(() => {
    setMessages(data ?? []);
  }, [data, setMessages]);

  useEffect(() => {
    if (!messagesContainerRef.current) {
      return;
    }

    messagesContainerRef.current.scrollTo({
      top: messagesContainerRef.current.scrollHeight,
      behavior: 'smooth'
    });
  }, [messages]);

  return (
    <div className="h-full max-h-screen relative flex flex-col">
      {/* header */}
      <div className="sticky top-0 inset-x-0 p-2 bg-white h-fit">
        <h3 className="text-black font-bold">Chat</h3>
      </div>

      {/* bubbles */}
      <div className="px-2 py-2 flex-1 max-h-full flex flex-col gap-2 overflow-y-auto" ref={messagesContainerRef}>
        {messages.map((message) => (
          <ChatBubble key={message.id} {...message} />
        ))}
      </div>

      {/* form */}
      <div className="sticky bottom-0 p-2">
        <form className="relative flex items-center justify-between gap-2" onSubmit={e => {
          e.preventDefault();
          if (input.trim()) {
            sendMessage({ text: input });
            setInput('');
          }
        }}>
          <Input value={input}
            className="flex-1"
            onChange={e => setInput(e.target.value)}
            disabled={status !== 'ready'}
            placeholder="Say something..." />
          <Button className="ml-auto" type="submit">
            {status === 'streaming' ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
            
          </Button>
        </form>
      </div>
    </div>
  )
}

export default ChatComponent;