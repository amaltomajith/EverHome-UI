const TypingIndicator = () => {
  return (
    <div className="flex items-end gap-2 animate-message-in">
      <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0 text-secondary-foreground text-xs font-bold">
        E
      </div>
      <div className="bot-message flex items-center gap-1.5 py-4">
        <span className="typing-dot" />
        <span className="typing-dot" />
        <span className="typing-dot" />
      </div>
    </div>
  );
};

export default TypingIndicator;
