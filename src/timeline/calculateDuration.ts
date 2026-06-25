import { compileTimeline } from "./compileTimeline";
import type { ConversationScene } from "./types";

export const calculateDuration = (scene: ConversationScene, fps: number) =>
  compileTimeline(scene, fps).durationInFrames;
