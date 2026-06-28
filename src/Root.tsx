import "./index.css";
import { Composition, type CalculateMetadataFunction } from "remotion";
import {
  defaultTextingVideoProps,
  TextingVideo,
  type TextingVideoProps,
} from "./compositions/TextingVideo";
import { scene001 } from "./scenes/scene-001";
import { scene002 } from "./scenes/scene-002";
import { scene003 } from "./scenes/scene-003";
import { calculateDuration } from "./timeline/calculateDuration";
import type { ConversationScene } from "./timeline/types";

const fps = 30;
const width = 1080;
const height = 1920;

const calculateTextingMetadata: CalculateMetadataFunction<
  TextingVideoProps
> = ({ props }) => {
  return {
    durationInFrames: calculateDuration(props.scene, fps),
    fps,
    width,
    height,
  };
};

const sceneCompositions: Array<{
  id: string;
  scene: ConversationScene;
}> = [
  { id: "TextingScene001", scene: scene001 },
  { id: "TextingScene002", scene: scene002 },
  { id: "TextingScene003", scene: scene003 },
];

const renderTextingComposition = (id: string, scene: ConversationScene) => (
  <Composition
    key={id}
    id={id}
    component={TextingVideo}
    defaultProps={{ scene }}
    calculateMetadata={calculateTextingMetadata}
    durationInFrames={calculateDuration(scene, fps)}
    fps={fps}
    width={width}
    height={height}
  />
);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {renderTextingComposition("TextingScene", defaultTextingVideoProps.scene)}
      {sceneCompositions.map(({ id, scene }) =>
        renderTextingComposition(id, scene),
      )}
    </>
  );
};
