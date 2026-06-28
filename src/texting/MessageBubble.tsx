import { Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import type { Message } from "../timeline/types";
import type { TextingTheme } from "../themes/types";

type MessageBubbleProps = {
  message: Message;
  showTimestamp: boolean;
  tapProgress?: number;
  theme: TextingTheme;
};

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  message,
  showTimestamp,
  tapProgress,
  theme,
}) => {
  const frame = useCurrentFrame();
  const isSent = message.side === "sent";
  const isTapped = tapProgress !== undefined;
  const pressAmount = isTapped
    ? interpolate(tapProgress, [0, 0.22, 0.55, 1], [0, 1, 0.55, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.16, 1, 0.3, 1),
      })
    : 0;
  const rippleAmount = isTapped
    ? interpolate(tapProgress, [0.08, 0.72], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.16, 1, 0.3, 1),
      })
    : 0;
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
        scale:
          interpolate(entrance, [0, 1], [0.97, 1]) -
          pressAmount * 0.018,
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
          maxWidth: message.linkPreview ? 520 : 486,
          borderRadius: 28,
          padding: message.linkPreview ? "10px 10px 18px" : "18px 22px 19px",
          overflow: "hidden",
          position: "relative",
        }}
      >
        {isTapped ? (
          <>
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: isSent
                  ? "rgba(255, 255, 255, 0.18)"
                  : "rgba(255, 255, 255, 0.1)",
                opacity: pressAmount,
                pointerEvents: "none",
                zIndex: 1,
              }}
            />
            <div
              style={{
                position: "absolute",
                right: message.linkPreview ? 70 : 34,
                top: message.linkPreview ? 184 : 28,
                width: 96,
                height: 96,
                borderRadius: 48,
                border: "5px solid rgba(255, 255, 255, 0.72)",
                backgroundColor: "rgba(255, 255, 255, 0.2)",
                opacity: interpolate(
                  rippleAmount,
                  [0, 0.2, 1],
                  [0, 0.95, 0],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  },
                ),
                scale: interpolate(rippleAmount, [0, 1], [0.28, 1.45]),
                pointerEvents: "none",
                zIndex: 4,
              }}
            />
          </>
        ) : null}
        {message.linkPreview ? (
          <div
            style={{
              backgroundColor: "rgba(0, 0, 0, 0.16)",
              borderRadius: 22,
              overflow: "hidden",
              marginBottom: 16,
              position: "relative",
              zIndex: 2,
            }}
          >
            {message.linkPreview.image ? (
              <Img
                src={staticFile(message.linkPreview.image)}
                style={{
                  display: "block",
                  width: "100%",
                  height: 246,
                  objectFit: "cover",
                  objectPosition: "top center",
                }}
              />
            ) : null}
            <div
              style={{
                padding: "14px 16px 16px",
                backgroundColor: isSent
                  ? "rgba(255, 255, 255, 0.16)"
                  : "rgba(0, 0, 0, 0.08)",
              }}
            >
              <div
                style={{
                  color: isSent ? theme.sentText : theme.receivedText,
                  fontSize: 24,
                  lineHeight: 1.16,
                  fontWeight: 800,
                  marginBottom: 6,
                }}
              >
                {message.linkPreview.title}
              </div>
              {message.linkPreview.description ? (
                <div
                  style={{
                    color: isSent ? theme.sentText : theme.receivedText,
                    opacity: 0.72,
                    fontSize: 18,
                    lineHeight: 1.24,
                    marginBottom: 9,
                  }}
                >
                  {message.linkPreview.description}
                </div>
              ) : null}
              <div
                style={{
                  color: isSent ? theme.sentText : theme.receivedText,
                  opacity: 0.58,
                  fontSize: 15,
                  lineHeight: 1,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  overflowWrap: "anywhere",
                  wordBreak: "break-word",
                }}
              >
                {message.linkPreview.siteName ?? message.linkPreview.url}
              </div>
            </div>
          </div>
        ) : null}
        <div
          style={{
            color: isSent ? theme.sentText : theme.receivedText,
            fontSize: 30,
            lineHeight: 1.22,
            fontWeight: 520,
            maxWidth: "100%",
            minWidth: 0,
            overflowWrap: "anywhere",
            wordBreak: "break-word",
            whiteSpace: "pre-wrap",
            padding: message.linkPreview ? "0 10px" : 0,
            position: "relative",
            zIndex: 2,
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
              paddingRight: message.linkPreview ? 10 : 0,
              textAlign: "right",
              fontWeight: 650,
              position: "relative",
              zIndex: 2,
            }}
          >
            {message.readReceipt}
          </div>
        ) : null}
      </div>
    </div>
  );
};
