import type { FrameState } from "../timeline/types";
import type { TextingTheme } from "../themes/types";

type MessageComposerProps = {
  state: FrameState;
  showKeyboard: boolean;
  theme: TextingTheme;
};

const keyboardRows = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];

export const MessageComposer: React.FC<MessageComposerProps> = ({
  state,
  showKeyboard,
  theme,
}) => {
  return (
    <div
      style={{
        ...theme.composer,
        flexShrink: 0,
        padding: "18px 22px 24px",
      }}
    >
      <div
        style={{
          ...theme.composerInput,
          minHeight: 64,
          borderRadius: 32,
          display: "flex",
          alignItems: "flex-end",
          padding: "15px 16px 15px 24px",
          gap: 14,
        }}
      >
        <div
          style={{
            color: state.draftText ? theme.headerText : theme.headerSubtext,
            fontSize: 25,
            lineHeight: 1.15,
            flex: 1,
            minWidth: 0,
            maxWidth: "100%",
            overflowWrap: "anywhere",
            wordBreak: "break-word",
            whiteSpace: "pre-wrap",
          }}
        >
          {state.draftText || "Message"}
          {state.draftText && state.cursorVisible ? (
            <span
              style={{
                display: "inline-block",
                width: 2,
                height: 28,
                marginLeft: 3,
                translate: "0px 4px",
                backgroundColor: theme.headerSubtext,
              }}
            />
          ) : null}
        </div>
        <div
          style={{
            width: 44,
            height: 44,
            flexShrink: 0,
            borderRadius: 22,
            backgroundColor: theme.sentBubble.backgroundColor,
            color: theme.sentText,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 24,
            fontWeight: 900,
          }}
        >
          ^
        </div>
      </div>
      {showKeyboard ? (
        <div
          style={{
            ...theme.keyboard,
            marginTop: 16,
            borderRadius: 24,
            padding: "18px 16px 22px",
          }}
        >
          {keyboardRows.map((row, rowIndex) => (
            <div
              key={row}
              style={{
                display: "flex",
                justifyContent: "center",
                gap: 7,
                marginTop: rowIndex === 0 ? 0 : 8,
              }}
            >
              {row.split("").map((key) => (
                <div
                  key={key}
                  style={{
                    width: rowIndex === 2 ? 42 : 44,
                    height: 48,
                    borderRadius: 10,
                    backgroundColor: "rgba(255, 255, 255, 0.72)",
                    color: "#1d2322",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 19,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    boxShadow: "0 2px 0 rgba(0, 0, 0, 0.12)",
                  }}
                >
                  {key}
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
};
