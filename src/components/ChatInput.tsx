import { useState, FormEvent } from "react";
import { Send } from "lucide-react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

const ChatInput = ({ onSend, disabled }: ChatInputProps) => {
  const [text, setText] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setText("");
  };

  const hasText = text.trim().length > 0;

  return (
    <div className="sticky bottom-0 z-20 bg-card border-t border-border">
      <form onSubmit={handleSubmit} className="px-4 py-3 flex items-center gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ask me how you can help..."
          disabled={disabled}
          className="flex-1 bg-muted rounded-full px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring transition-all"
        />
        <button
          type="submit"
          disabled={!hasText || disabled}
          className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
            hasText
              ? "bg-primary text-primary-foreground shadow-md hover:shadow-lg active:scale-95"
              : "bg-muted text-muted-foreground"
          }`}
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
      <p className="text-center text-[10px] text-muted-foreground pb-2">
        Official Praja Kirana Seva Trust Portal
      </p>
    </div>
  );
};

export default ChatInput;
