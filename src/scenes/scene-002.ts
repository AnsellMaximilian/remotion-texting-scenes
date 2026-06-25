import type { ConversationScene } from "../timeline/types";

export const scene002: ConversationScene = {
  contact: {
    name: "Cousin",
    status: "online",
    avatarInitials: "C",
  },
  theme: "cinematic",
  showKeyboard: true,
  showTimestamps: false,
  actions: [
    {
      type: "receive",
      text: "So about how much would I have to pay you think?",
    },
    { type: "pause", durationMs: 1350 },
    { type: "type", text: "Hey, my rate is", speedMsPerCharacter: 92 },
    { type: "pause", durationMs: 980 },
    { type: "type", text: "...", speedMsPerCharacter: 260 },
    { type: "pause", durationMs: 1280 },
    { type: "backspace", characters: 18, speedMsPerCharacter: 38 },
    { type: "pause", durationMs: 720 },
    { type: "type", text: "So the total would be", speedMsPerCharacter: 86 },
    { type: "pause", durationMs: 1160 },
    { type: "type", text: "...", speedMsPerCharacter: 240 },
    { type: "pause", durationMs: 1450 },
    { type: "backspace", characters: 24, speedMsPerCharacter: 34 },
    { type: "pause", durationMs: 930 },
    { type: "type", text: "Since you're family", speedMsPerCharacter: 105 },
    { type: "pause", durationMs: 1650 },
    { type: "type", text: "...", speedMsPerCharacter: 300 },
    { type: "pause", durationMs: 1800 },
    { type: "backspace", characters: 22, speedMsPerCharacter: 32 },
    { type: "pause", durationMs: 1800 },
  ],
};
