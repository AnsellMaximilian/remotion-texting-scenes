import { interpolate, useCurrentFrame } from "remotion";
import type { TextingTheme } from "../themes/types";

type TypingIndicatorProps = {
  theme: TextingTheme;
};

export const TypingIndicator: React.FC<TypingIndicatorProps> = ({ theme }) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        alignSelf: "flex-start",
        display: "flex",
        gap: 8,
        padding: "19px 23px",
        borderRadius: 28,
        borderBottomLeftRadius: 8,
        ...theme.receivedBubble,
      }}
    >
      {[0, 1, 2].map((dot) => (
        <div
          key={dot}
          style={{
            width: 10,
            height: 10,
            borderRadius: 5,
            backgroundColor: theme.typingDot,
            opacity: interpolate(
              (frame + dot * 5) % 30,
              [0, 15, 30],
              [0.34, 1, 0.34],
            ),
          }}
        />
      ))}
    </div>
  );
};
