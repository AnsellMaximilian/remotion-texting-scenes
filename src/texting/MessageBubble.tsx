import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { Message } from "../timeline/types";
import type { TextingTheme } from "../themes/types";

type MessageBubbleProps = {
  message: Message;
  showTimestamp: boolean;
  theme: TextingTheme;
};

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  message,
  showTimestamp,
  theme,
}) => {
  const frame = useCurrentFrame();
  const isSent = message.side === "sent";
  const entrance = interpolate(frame - message.frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: isSent ? "flex-end" : "flex-start",
        opacity: entrance,
        translate: `0px ${interpolate(entrance, [0, 1], [18, 0])}px`,
        scale: interpolate(entrance, [0, 1], [0.97, 1]),
      }}
    >
      {showTimestamp && message.timestamp ? (
        <div
          style={{
            color: theme.timestamp,
            fontSize: 18,
            margin: "0 12px 8px",
          }}
        >
          {message.timestamp}
        </div>
      ) : null}
      <div
        style={{
          ...(isSent ? theme.sentBubble : theme.receivedBubble),
          maxWidth: 486,
          borderRadius: 28,
          padding: "18px 22px 19px",
        }}
      >
        <div
          style={{
            color: isSent ? theme.sentText : theme.receivedText,
            fontSize: 30,
            lineHeight: 1.22,
            fontWeight: 520,
            overflowWrap: "break-word",
          }}
        >
          {message.text}
        </div>
        {isSent && message.readReceipt ? (
          <div
            style={{
              color: theme.receipt,
              fontSize: 15,
              lineHeight: 1,
              marginTop: 10,
              textAlign: "right",
              fontWeight: 650,
            }}
          >
            {message.readReceipt}
          </div>
        ) : null}
      </div>
    </div>
  );
};
