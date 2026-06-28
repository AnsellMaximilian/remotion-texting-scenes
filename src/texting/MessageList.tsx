import type { FrameState } from "../timeline/types";
import type { TextingTheme } from "../themes/types";
import { MessageBubble } from "./MessageBubble";
import { TypingIndicator } from "./TypingIndicator";

type MessageListProps = {
  state: FrameState;
  showTimestamps: boolean;
  theme: TextingTheme;
};

export const MessageList: React.FC<MessageListProps> = ({
  state,
  showTimestamps,
  theme,
}) => {
  const extraRows = state.typingIndicatorVisible ? 1 : 0;
  const scrollOffset = Math.max(0, state.messages.length + extraRows - 5) * 112;

  return (
    <div
      style={{
        position: "relative",
        flex: 1,
        overflow: "hidden",
        padding: "30px 28px",
      }}
    >
      <div
        style={{
          minHeight: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          gap: 18,
          translate: `0px -${scrollOffset}px`,
        }}
      >
        {state.messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
            showTimestamp={showTimestamps}
            tapProgress={
              state.tappedMessageId === message.id ? state.tapProgress : undefined
            }
            theme={theme}
          />
        ))}
        {state.typingIndicatorVisible ? <TypingIndicator theme={theme} /> : null}
      </div>
    </div>
  );
};
