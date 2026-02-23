import { Message } from "@/lib/chatUtils";
import MarkdownMessage from "@/components/MarkdownMessage";

interface ChatMessageProps {
  message: Message;
}

const ChatMessage = ({ message }: ChatMessageProps) => {
  const isBot = message.sender === "bot";

  return (
    <div
      className={`flex items-end gap-2 animate-message-in ${
        isBot ? "justify-start" : "justify-end"
      }`}
    >
      {isBot && (
        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0 text-secondary-foreground text-xs font-bold">
          E
        </div>
      )}
      <div className={isBot ? "bot-message" : "user-message"}>
        {isBot ? (
          <MarkdownMessage content={message.text} />
        ) : (
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
