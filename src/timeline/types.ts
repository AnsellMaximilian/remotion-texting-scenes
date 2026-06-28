export type ThemeName = "minimal" | "dark" | "cinematic";

export type Contact = {
  name: string;
  status?: string;
  avatarInitials?: string;
};

export type LinkPreview = {
  url: string;
  title: string;
  description?: string;
  image?: string;
  siteName?: string;
};

export type ConversationAction =
  | { type: "type"; text: string; speedMsPerCharacter?: number }
  | { type: "pause"; durationMs: number }
  | { type: "backspace"; characters: number; speedMsPerCharacter?: number }
  | { type: "send"; readReceipt?: string; linkPreview?: LinkPreview }
  | {
      type: "receive";
      text: string;
      timestamp?: string;
      linkPreview?: LinkPreview;
    }
  | { type: "typing-indicator"; durationMs: number }
  | {
      type: "tap-message";
      target: "last" | "last-sent" | "last-received" | string;
      durationMs?: number;
    };

export type ConversationScene = {
  contact: Contact;
  actions: ConversationAction[];
  theme?: ThemeName;
  showKeyboard?: boolean;
  showTimestamps?: boolean;
};

export type Message = {
  id: string;
  side: "sent" | "received";
  text: string;
  frame: number;
  timestamp?: string;
  readReceipt?: string;
  linkPreview?: LinkPreview;
};

export type FrameState = {
  draftText: string;
  messages: Message[];
  typingIndicatorVisible: boolean;
  cursorVisible: boolean;
  tappedMessageId?: string;
  tapProgress?: number;
};

export type TimelineSegment = {
  index: number;
  action: ConversationAction;
  startFrame: number;
  endFrame: number;
  draftBefore: string;
  draftAfter: string;
  messagesBefore: Message[];
  messagesAfter: Message[];
};

export type CompiledTimeline = {
  fps: number;
  durationInFrames: number;
  segments: TimelineSegment[];
};
