import { useState, useRef, useEffect, useCallback } from "react";
import ChatHeader from "@/components/ChatHeader";
import QuickActions from "@/components/QuickActions";
import ChatMessage from "@/components/ChatMessage";
import ChatInput from "@/components/ChatInput";
import TypingIndicator from "@/components/TypingIndicator";
import { Message, sendChatMessage } from "@/lib/chatUtils";
import heroBg from "@/assets/hero-bg.jpg";

const WELCOME_MESSAGE: Message = {
  id: "welcome",
  text: "Welcome to Everhome! 🏡💚\n\nI'm here to help you connect with the Praja Kirana Seva Charitable Trust. Whether you'd like to donate, volunteer, or sponsor a child — I'm happy to guide you.\n\nHow can I help you today?",
  sender: "bot",
  timestamp: new Date(),
};

const Index = () => {
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  const sendMessage = useCallback(
    async (text: string) => {
      const userMsg: Message = {
        id: Date.now().toString(),
        text,
        sender: "user",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setIsTyping(true);

      try {
        const reply = await sendChatMessage(text);
        const botMsg: Message = {
          id: (Date.now() + 1).toString(),
          text: reply,
          sender: "bot",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botMsg]);
      } catch {
        const errorMsg: Message = {
          id: (Date.now() + 1).toString(),
          text: "Sorry, I'm having trouble connecting right now. Please try again in a moment. 💚",
          sender: "bot",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, errorMsg]);
      } finally {
        setIsTyping(false);
      }
    },
    []
  );

  return (
    <div className="flex flex-col h-screen max-w-lg mx-auto bg-background relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <ChatHeader />
      <QuickActions onAction={sendMessage} />
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 relative z-10">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        {isTyping && <TypingIndicator />}
        <div ref={chatEndRef} />
      </div>
      <ChatInput onSend={sendMessage} disabled={isTyping} />
    </div>
  );
};

export default Index;
