export interface Message {
  id: string;
  text: string;
  sender: "bot" | "user";
  timestamp: Date;
}

const API_URL = "https://ever-home.vercel.app/api/chat";

export async function sendChatMessage(userMessage: string): Promise<string> {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: userMessage }),
  });

  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }

  const data = await res.json();
  return data.reply ?? "Sorry, I couldn't get a response. Please try again.";
}
