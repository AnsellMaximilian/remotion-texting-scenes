import type { ConversationScene } from "../timeline/types";

const deliverlyUrl =
  "https://deliverlyportal.vercel.app/p/XlOtCBfzf0pq19XNM80AD9Dt";

export const scene003: ConversationScene = {
  contact: {
    name: "Cousin",
    status: "online",
    avatarInitials: "C",
  },
  theme: "cinematic",
  showTimestamps: false,
  actions: [
    { type: "receive", text: "So what do I owe you for the site?" },
    { type: "pause", durationMs: 1050 },
    { type: "type", text: "I'll send over the plan.", speedMsPerCharacter: 74 },
    { type: "send", readReceipt: "Delivered" },
    { type: "pause", durationMs: 900 },
    {
      type: "type",
      text: `Here's the project plan. You can review the deliverables, schedule, and pricing here.\n\n${deliverlyUrl}`,
      speedMsPerCharacter: 42,
    },
    { type: "pause", durationMs: 420 },
    {
      type: "send",
      readReceipt: "Delivered",
      linkPreview: {
        url: deliverlyUrl,
        title: "Deliverly project plan",
        description: "Deliverables, schedule, pricing, and shareable approval link.",
        image: "deliverly-plan-screenshot.png",
        siteName: "deliverlyportal.vercel.app",
      },
    },
    { type: "pause", durationMs: 650 },
    { type: "tap-message", target: "last-sent", durationMs: 820 },
  ],
};
