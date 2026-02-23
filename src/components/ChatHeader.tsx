import { Heart } from "lucide-react";

const ChatHeader = () => {
  return (
    <header className="sticky top-0 z-20 bg-card px-4 py-3 flex items-center gap-3" style={{ boxShadow: "var(--header-shadow)" }}>
      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
        <Heart className="w-5 h-5 text-primary-foreground" fill="currentColor" />
      </div>
      <div className="flex flex-col">
        <h1 className="text-lg font-bold leading-tight text-foreground">Everhome Assistant</h1>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs text-muted-foreground font-medium">Online — Ready to help</span>
        </div>
      </div>
    </header>
  );
};

export default ChatHeader;
