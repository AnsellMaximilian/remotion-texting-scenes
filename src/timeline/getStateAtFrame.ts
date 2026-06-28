import type { CompiledTimeline, FrameState, TimelineSegment } from "./types";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const activeSegmentAtFrame = (
  timeline: CompiledTimeline,
  frame: number,
): TimelineSegment | undefined =>
  timeline.segments.find(
    (segment) => frame >= segment.startFrame && frame < segment.endFrame,
  );

const resolveTapTarget = (
  segment: TimelineSegment,
): string | undefined => {
  if (segment.action.type !== "tap-message") {
    return undefined;
  }

  if (segment.action.target === "last") {
    return segment.messagesBefore[segment.messagesBefore.length - 1]?.id;
  }

  if (segment.action.target === "last-sent") {
    return [...segment.messagesBefore]
      .reverse()
      .find((message) => message.side === "sent")?.id;
  }

  if (segment.action.target === "last-received") {
    return [...segment.messagesBefore]
      .reverse()
      .find((message) => message.side === "received")?.id;
  }

  return segment.action.target;
};

export const getStateAtFrame = (
  timeline: CompiledTimeline,
  frame: number,
): FrameState => {
  const segment = activeSegmentAtFrame(timeline, frame);
  const lastCompleted = [...timeline.segments]
    .reverse()
    .find((item) => item.endFrame <= frame);

  const baseDraft = lastCompleted?.draftAfter ?? "";
  const baseMessages = lastCompleted?.messagesAfter ?? [];
  const cursorVisible = Math.floor(frame / 14) % 2 === 0;

  if (!segment) {
    return {
      draftText: baseDraft,
      messages: baseMessages,
      typingIndicatorVisible: false,
      cursorVisible,
    };
  }

  const { action, startFrame, endFrame, draftBefore, messagesBefore } = segment;
  const progress = clamp(
    (frame - startFrame + 1) / Math.max(1, endFrame - startFrame),
    0,
    1,
  );

  if (action.type === "type") {
    const visibleCharacters = Math.floor(action.text.length * progress);

    return {
      draftText: `${draftBefore}${action.text.slice(0, visibleCharacters)}`,
      messages: messagesBefore,
      typingIndicatorVisible: false,
      cursorVisible,
    };
  }

  if (action.type === "backspace") {
    const removedCharacters = Math.floor(action.characters * progress);

    return {
      draftText: draftBefore.slice(
        0,
        Math.max(0, draftBefore.length - removedCharacters),
      ),
      messages: messagesBefore,
      typingIndicatorVisible: false,
      cursorVisible,
    };
  }

  if (action.type === "typing-indicator") {
    return {
      draftText: draftBefore,
      messages: messagesBefore,
      typingIndicatorVisible: true,
      cursorVisible,
    };
  }

  if (action.type === "tap-message") {
    return {
      draftText: draftBefore,
      messages: messagesBefore,
      typingIndicatorVisible: false,
      cursorVisible,
      tappedMessageId: resolveTapTarget(segment),
      tapProgress: progress,
    };
  }

  return {
    draftText: segment.draftAfter,
    messages: segment.messagesAfter,
    typingIndicatorVisible: false,
    cursorVisible,
  };
};
