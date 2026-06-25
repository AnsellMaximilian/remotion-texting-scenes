import type { CSSProperties } from "react";

export type TextingTheme = {
  name: string;
  background: string;
  phone: CSSProperties;
  screen: CSSProperties;
  header: CSSProperties;
  headerText: string;
  headerSubtext: string;
  avatar: CSSProperties;
  sentBubble: CSSProperties;
  receivedBubble: CSSProperties;
  sentText: string;
  receivedText: string;
  composer: CSSProperties;
  composerInput: CSSProperties;
  keyboard: CSSProperties;
  timestamp: string;
  receipt: string;
  typingDot: string;
};
