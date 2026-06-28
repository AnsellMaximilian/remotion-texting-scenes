import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { scene003 } from "../scenes/scene-003";
import { getTheme } from "../themes";
import { compileTimeline } from "../timeline/compileTimeline";
import { getStateAtFrame } from "../timeline/getStateAtFrame";
import type { ConversationScene } from "../timeline/types";
import { PhoneScreen } from "../texting/PhoneScreen";

export type TextingVideoProps = {
  scene: ConversationScene;
};

export const defaultTextingVideoProps: TextingVideoProps = {
  scene: scene003,
};

export const TextingVideo: React.FC<TextingVideoProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeline = compileTimeline(scene, fps);
  const state = getStateAtFrame(timeline, frame);
  const theme = getTheme(scene.theme);

  return (
    <AbsoluteFill
      style={{
        background: theme.background,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <PhoneScreen
        contact={scene.contact}
        state={state}
        showKeyboard={scene.showKeyboard ?? false}
        showTimestamps={scene.showTimestamps ?? false}
        theme={theme}
      />
    </AbsoluteFill>
  );
};
