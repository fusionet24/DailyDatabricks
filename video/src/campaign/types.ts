export type Clause = "INSERT" | "UPDATE" | "DELETE";
export type Lang = "sql" | "python" | "bash" | "yaml" | "json" | "text";

export interface Point {
  title: string;
  text?: string;
  /** Short label on the right, for example "BEFORE" or "7 DAYS". */
  tag?: string;
}

interface SlideBase {
  /** Sidebar title, one entry per line. */
  side: string[];
  heading: string;
  /** Red banner under the content. */
  note?: string;
  /** Scene length. Videos only. */
  seconds?: number;
}

export interface PointsSlide extends SlideBase {
  kind: "points";
  points: Point[];
}
export interface CodeSlide extends SlideBase {
  kind: "code";
  lang: Lang;
  code: string;
  /** 1-based line numbers to emphasize. */
  highlight?: number[];
  chips?: string[];
}
export interface TableSlide extends SlideBase {
  kind: "table";
  columns: string[];
  rows: string[][];
  /** 0-based row indexes to emphasize. */
  highlight?: number[];
}
export interface CompareSlide extends SlideBase {
  kind: "compare";
  lang: Lang;
  left: { label: string; code: string; caption?: string };
  right: { label: string; code: string; caption?: string };
}
/** An animated diagram from visuals.tsx. Videos only. */
export interface VisualSlide extends SlideBase {
  kind: "visual";
  visual: string;
}

export type Slide =
  | PointsSlide
  | CodeSlide
  | TableSlide
  | CompareSlide
  | VisualSlide;

export interface ReleaseSpec {
  slug: string;
  clause: Clause;
  /** For example "GA", "Beta", or "Ends February 1, 2027". */
  status: string;
  /** For example "December 2026". */
  released: string;
  title: {
    eyebrow: string;
    /** One entry per line, rendered in capitals. */
    headline: string[];
    sub: string;
    pill?: string;
    seconds?: number;
  };
  slides: Slide[];
  cta: { headline: string[]; code?: string; seconds?: number };
  [key: string]: unknown;
}
