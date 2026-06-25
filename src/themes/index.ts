import type { ThemeName } from "../timeline/types";
import { cinematicTheme } from "./cinematic";
import { darkTheme } from "./dark";
import { minimalTheme } from "./minimal";
import type { TextingTheme } from "./types";

const themes: Record<ThemeName, TextingTheme> = {
  cinematic: cinematicTheme,
  dark: darkTheme,
  minimal: minimalTheme,
};

export const getTheme = (name: ThemeName = "minimal") => themes[name];
