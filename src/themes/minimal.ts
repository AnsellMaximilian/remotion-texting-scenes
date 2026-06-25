import type { TextingTheme } from "./types";

export const minimalTheme: TextingTheme = {
  name: "minimal",
  background: "linear-gradient(145deg, #f4f1eb 0%, #dbe4e0 100%)",
  phone: {
    backgroundColor: "#111315",
    boxShadow: "0 44px 120px rgba(29, 35, 38, 0.34)",
  },
  screen: {
    backgroundColor: "#f9faf7",
  },
  header: {
    backgroundColor: "rgba(249, 250, 247, 0.95)",
    borderBottom: "1px solid rgba(17, 19, 21, 0.08)",
  },
  headerText: "#17191c",
  headerSubtext: "#68716f",
  avatar: {
    background: "linear-gradient(135deg, #58a58d, #286f61)",
    color: "#ffffff",
  },
  sentBubble: {
    backgroundColor: "#1f7a63",
    borderBottomRightRadius: 8,
  },
  receivedBubble: {
    backgroundColor: "#ffffff",
    borderBottomLeftRadius: 8,
    boxShadow: "0 10px 26px rgba(40, 49, 47, 0.08)",
  },
  sentText: "#ffffff",
  receivedText: "#17191c",
  composer: {
    backgroundColor: "rgba(249, 250, 247, 0.96)",
    borderTop: "1px solid rgba(17, 19, 21, 0.08)",
  },
  composerInput: {
    backgroundColor: "#ffffff",
    border: "1px solid rgba(17, 19, 21, 0.08)",
  },
  keyboard: {
    backgroundColor: "#e7ebe7",
  },
  timestamp: "#7c8582",
  receipt: "rgba(255, 255, 255, 0.72)",
  typingDot: "#8a938f",
};
