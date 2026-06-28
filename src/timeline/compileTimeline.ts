import type {
  CompiledTimeline,
  ConversationAction,
  ConversationScene,
  Message,
  TimelineSegment,
} from "./types";

const DEFAULT_TYPE_MS = 58;
const DEFAULT_BACKSPACE_MS = 42;
const MESSAGE_ACTION_MS = 260;
const TAP_ACTION_MS = 720;
const END_HOLD_MS = 1200;

const msToFrames = (ms: number, fps: number) =>
  Math.max(1, Math.round((ms / 1000) * fps));

const actionDuration = (action: ConversationAction, fps: number) => {
  if (action.type === "type") {
    return msToFrames(
      action.text.length * (action.speedMsPerCharacter ?? DEFAULT_TYPE_MS),
      fps,
    );
  }

  if (action.type === "backspace") {
    return msToFrames(
      action.characters * (action.speedMsPerCharacter ?? DEFAULT_BACKSPACE_MS),
      fps,
    );
  }

  if (action.type === "pause" || action.type === "typing-indicator") {
    return msToFrames(action.durationMs, fps);
  }

  if (action.type === "tap-message") {
    return msToFrames(action.durationMs ?? TAP_ACTION_MS, fps);
  }

  return msToFrames(MESSAGE_ACTION_MS, fps);
};

export const compileTimeline = (
  scene: ConversationScene,
  fps: number,
): CompiledTimeline => {
  let cursorFrame = 0;
  let draft = "";
  let messages: Message[] = [];

  const segments: TimelineSegment[] = scene.actions.map((action, index) => {
    const startFrame = cursorFrame;
    const endFrame = startFrame + actionDuration(action, fps);
    const draftBefore = draft;
    const messagesBefore = messages;

    if (action.type === "type") {
      draft += action.text;
    }

    if (action.type === "backspace") {
      draft = draft.slice(0, Math.max(0, draft.length - action.characters));
    }

    if (action.type === "send" && draft.trim().length > 0) {
      messages = [
        ...messages,
        {
          id: `message-${index}`,
          side: "sent",
          text: draft,
          frame: startFrame,
          readReceipt: action.readReceipt ?? "Delivered",
          linkPreview: action.linkPreview,
        },
      ];
      draft = "";
    }

    if (action.type === "receive") {
      messages = [
        ...messages,
        {
          id: `message-${index}`,
          side: "received",
          text: action.text,
          frame: startFrame,
          timestamp: action.timestamp,
          linkPreview: action.linkPreview,
        },
      ];
    }

    const segment: TimelineSegment = {
      index,
      action,
      startFrame,
      endFrame,
      draftBefore,
      draftAfter: draft,
      messagesBefore,
      messagesAfter: messages,
    };

    cursorFrame = endFrame;
    return segment;
  });

  return {
    fps,
    segments,
    durationInFrames: cursorFrame + msToFrames(END_HOLD_MS, fps),
  };
};
