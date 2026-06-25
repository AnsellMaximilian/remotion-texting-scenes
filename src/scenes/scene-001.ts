import type { ConversationScene } from "../timeline/types";

export const scene001: ConversationScene = {
  contact: {
    name: "Sarah",
    status: "online",
    avatarInitials: "S",
  },
  theme: "cinematic",
  showKeyboard: true,
  showTimestamps: true,
  actions: [
    { type: "type", text: "Are you still coming tonight?" },
    { type: "pause", durationMs: 800 },
    { type: "backspace", characters: 15 },
    { type: "type", text: "free tonight?" },
    { type: "send", readReceipt: "Delivered" },
    { type: "pause", durationMs: 1200 },
    { type: "typing-indicator", durationMs: 1600 },
    { type: "receive", text: "Yeah. What time?", timestamp: "8:42 PM" },
    { type: "pause", durationMs: 550 },
    { type: "type", text: "Maybe 8:30? I can pick you up." },
    { type: "send", readReceipt: "Read" },
    { type: "typing-indicator", durationMs: 1200 },
    { type: "receive", text: "Perfect. See you then.", timestamp: "8:43 PM" },
  ],
};
