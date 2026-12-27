import { createContext, useContext } from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { Clause } from "./types";

export const RED = "#CC3333"; // CAROUSEL_COLORS.bgRed
export const INK = "#1A1A1A";
export const HASHTAG = "#MergeInto2027";

export const CLAUSE_TEXT: Record<Clause, string> = {
  INSERT: "WHEN NOT MATCHED THEN INSERT",
  UPDATE: "WHEN MATCHED THEN UPDATE",
  DELETE: "WHEN MATCHED THEN DELETE",
};

/** Title slide colors. The clause sets the background, so a feed reads at a glance. */
export const CLAUSE_THEME: Record<
  Clause,
  { bg: string; fg: string; accent: string; onAccent: string; brick: string }
> = {
  INSERT: { bg: RED, fg: "#FFFFFF", accent: "#FFFFFF", onAccent: RED, brick: "rgba(255,255,255,0.20)" },
  UPDATE: { bg: INK, fg: "#FFFFFF", accent: RED, onAccent: "#FFFFFF", brick: "rgba(255,255,255,0.13)" },
  DELETE: { bg: "#FFFFFF", fg: INK, accent: RED, onAccent: "#FFFFFF", brick: "rgba(26,26,26,0.10)" },
};

export interface Palette {
  bg: string;
  card: string;
  codeBg: string;
  text: string;
  muted: string;
  heading: string;
  line: string;
  keyword: string;
  string: string;
  number: string;
  fn: string;
  comment: string;
  highlight: string;
  shadow: string;
}

export const LIGHT: Palette = {
  bg: "#FFFFFF",
  card: "#F4F4F4",
  codeBg: "#FFFFFF",
  text: INK,
  muted: "#5F6368",
  heading: RED,
  line: "#9E9E9E",
  keyword: "#D32F2F",
  string: "#2E7D32",
  number: "#2E7D32",
  fn: "#D32F2F",
  comment: "#757575",
  highlight: "rgba(204,51,51,0.10)",
  shadow: "0 18px 48px rgba(0,0,0,0.18)",
};

export const DARK: Palette = {
  bg: "#1E1E2E",
  card: "#2D2D44",
  codeBg: "#2D2D44",
  text: "#FFFFFF",
  muted: "#B7BAC8",
  heading: "#FFFFFF",
  line: "#7C809A",
  keyword: "#D79BEA",
  string: "#A5D37F",
  number: "#E5C07B",
  fn: "#74BBF5",
  comment: "#9096AD",
  highlight: "rgba(230,57,70,0.28)",
  shadow: "0 18px 48px rgba(0,0,0,0.35)",
};

/** Carousels render the finished state. Videos animate into it. */
export const Mode = createContext<{ animated: boolean; palette: Palette }>({
  animated: false,
  palette: LIGHT,
});

export const usePalette = () => useContext(Mode).palette;

/** Eased 0..1 progress that starts at `delay` frames. Always 1 in a carousel. */
export const useProgress = () => {
  const { animated } = useContext(Mode);
  const frame = useCurrentFrame();
  return (delay = 0, duration = 14) =>
    animated
      ? interpolate(frame, [delay, delay + duration], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 1;
};

/** Fade and rise, driven by a 0..1 progress value. */
export const rise = (p: number, distance = 24) => ({
  opacity: p,
  transform: `translateY(${(1 - p) * distance}px)`,
});
