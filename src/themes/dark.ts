import type { TextingTheme } from "./types";

export const darkTheme: TextingTheme = {
  name: "dark",
  background: "linear-gradient(145deg, #111317 0%, #273232 100%)",
  phone: {
    backgroundColor: "#050607",
    boxShadow: "0 54px 140px rgba(0, 0, 0, 0.55)",
  },
  screen: {
    backgroundColor: "#101315",
  },
  header: {
    backgroundColor: "rgba(16, 19, 21, 0.96)",
    borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
  },
  headerText: "#f7f5ee",
  headerSubtext: "#91a19b",
  avatar: {
    background: "linear-gradient(135deg, #d8b45c, #8b6c24)",
    color: "#131313",
  },
  sentBubble: {
    backgroundColor: "#3b7c6d",
    borderBottomRightRadius: 8,
  },
  receivedBubble: {
    backgroundColor: "#22282a",
    borderBottomLeftRadius: 8,
  },
  sentText: "#ffffff",
  receivedText: "#f7f5ee",
  composer: {
    backgroundColor: "rgba(16, 19, 21, 0.98)",
    borderTop: "1px solid rgba(255, 255, 255, 0.08)",
  },
  composerInput: {
    backgroundColor: "#1c2224",
    border: "1px solid rgba(255, 255, 255, 0.08)",
  },
  keyboard: {
    backgroundColor: "#202629",
  },
  timestamp: "#7e8b88",
  receipt: "rgba(255, 255, 255, 0.62)",
  typingDot: "#96a39f",
};
