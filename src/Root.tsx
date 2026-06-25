import "./index.css";
import { Composition, type CalculateMetadataFunction } from "remotion";
import {
  defaultTextingVideoProps,
  TextingVideo,
  type TextingVideoProps,
} from "./compositions/TextingVideo";
import { calculateDuration } from "./timeline/calculateDuration";

const fps = 30;

const calculateTextingMetadata: CalculateMetadataFunction<
  TextingVideoProps
> = ({ props }) => {
  return {
    durationInFrames: calculateDuration(props.scene, fps),
    fps,
    width: 1080,
    height: 1920,
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TextingScene"
        component={TextingVideo}
        defaultProps={defaultTextingVideoProps}
        calculateMetadata={calculateTextingMetadata}
        durationInFrames={calculateDuration(defaultTextingVideoProps.scene, fps)}
        fps={fps}
        width={1080}
        height={1920}
      />
    </>
  );
};
