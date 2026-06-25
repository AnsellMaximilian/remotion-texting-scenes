import type { ConversationScene } from "../timeline/types";

export const scene002: ConversationScene = {
  contact: {
    name: "Mom",
    status: "last seen 5 min ago",
    avatarInitials: "M",
  },
  theme: "minimal",
  showKeyboard: true,
  actions: [
    { type: "receive", text: "Did you eat already?" },
    { type: "pause", durationMs: 700 },
    { type: "type", text: "Yes" },
    { type: "pause", durationMs: 400 },
    { type: "backspace", characters: 3 },
    { type: "type", text: "Almost. Ordering now." },
    { type: "send", readReceipt: "Delivered" },
    { type: "typing-indicator", durationMs: 1300 },
    { type: "receive", text: "Good. Send me a photo later." },
  ],
};
