import type { TextingTheme } from "./types";

export const cinematicTheme: TextingTheme = {
  name: "cinematic",
  background:
    "radial-gradient(circle at 50% 18%, rgba(240, 196, 123, 0.22), transparent 34%), linear-gradient(155deg, #182020 0%, #0c1113 54%, #2d2620 100%)",
  phone: {
    backgroundColor: "#080a0b",
    boxShadow: "0 58px 160px rgba(0, 0, 0, 0.62)",
  },
  screen: {
    backgroundColor: "#131817",
  },
  header: {
    backgroundColor: "rgba(19, 24, 23, 0.94)",
    borderBottom: "1px solid rgba(239, 219, 184, 0.12)",
  },
  headerText: "#f7ebd6",
  headerSubtext: "#a99f8f",
  avatar: {
    background: "linear-gradient(135deg, #f0c47b, #9e6e37)",
    color: "#14100a",
  },
  sentBubble: {
    backgroundColor: "#d8a052",
    borderBottomRightRadius: 8,
  },
  receivedBubble: {
    backgroundColor: "#262b29",
    border: "1px solid rgba(239, 219, 184, 0.08)",
    borderBottomLeftRadius: 8,
  },
  sentText: "#17120b",
  receivedText: "#f7ebd6",
  composer: {
    backgroundColor: "rgba(19, 24, 23, 0.98)",
    borderTop: "1px solid rgba(239, 219, 184, 0.1)",
  },
  composerInput: {
    backgroundColor: "#222827",
    border: "1px solid rgba(239, 219, 184, 0.12)",
  },
  keyboard: {
    backgroundColor: "#1e2423",
  },
  timestamp: "#988f82",
  receipt: "rgba(23, 18, 11, 0.62)",
  typingDot: "#b4a896",
};
