import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FONT, widthInEm } from "./fonts";
import { highlightLine } from "./highlight";
import {
  CLAUSE_TEXT,
  CLAUSE_THEME,
  HASHTAG,
  INK,
  RED,
  rise,
  usePalette,
  useProgress,
} from "./theme";
import type {
  Clause,
  CodeSlide,
  CompareSlide,
  Lang,
  PointsSlide,
  ReleaseSpec,
  Slide,
  TableSlide,
} from "./types";
import { VISUALS } from "./visuals";

const W = 1920;
const H = 1080;
const SIDEBAR = 460;
const PAD = 76;
export const CONTENT_W = W - SIDEBAR - PAD * 2;
const HEADING_H = 106; // heading plus gap
const FOOTER_H = 84;
export const CONTENT_H = H - 56 - HEADING_H - FOOTER_H;

/** Largest font size at which `lines` fit in the box. */
const fit = (
  lines: string[],
  boxW: number,
  boxH: number,
  charEm: number,
  lineEm: number,
  max: number,
) => {
  const longest = Math.max(1, ...lines.map((l) => l.length));
  return Math.floor(
    Math.min(max, boxW / (longest * charEm), boxH / (lines.length * lineEm)),
  );
};

/** The same for a line set in the display font, which isn't monospaced. */
const fitDisplay = (lines: string[], boxW: number, boxH: number, lineEm: number, max: number) =>
  Math.floor(
    Math.min(max, boxW / widthInEm(lines, FONT.display, 700), boxH / (lines.length * lineEm)),
  );

/**
 * The campaign motif: a target table drawn as bricks, with one row inserted,
 * updated, or deleted.
 */
const Bricks: React.FC<{ clause: Clause }> = ({ clause }) => {
  const t = CLAUSE_THEME[clause];
  const p = useProgress();
  const change = p(16, 18);
  const rowH = 104;
  const gap = 20;
  const width = 560;
  return (
    <div style={{ position: "absolute", right: -70, top: 118, width }}>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const active = i === 3;
        const split = [0.38, 0.62, 0.3, 0, 0.55, 0.42, 0.66][i];
        const base: React.CSSProperties = {
          height: rowH,
          borderRadius: 12,
          boxSizing: "border-box",
        };
        if (!active) {
          return (
            <div key={i} style={{ display: "flex", gap, marginBottom: gap }}>
              <div style={{ ...base, width: `${split * 100}%`, background: t.brick }} />
              <div style={{ ...base, flex: 1, background: t.brick }} />
            </div>
          );
        }
        const sign = { INSERT: "+", UPDATE: "~", DELETE: "\u2212" }[clause];
        const deleted = clause === "DELETE";
        const shift = clause === "INSERT" ? -130 + (1 - change) * 260 : deleted ? -130 * change : -60;
        return (
          <div
            key={i}
            style={{
              ...base,
              marginBottom: gap,
              transform: `translateX(${shift}px)`,
              background: deleted ? "transparent" : t.accent,
              border: deleted ? `6px dashed ${t.accent}` : "none",
              color: deleted ? t.accent : t.onAccent,
              display: "flex",
              alignItems: "center",
              padding: "0 34px",
              fontFamily: FONT.code,
              fontWeight: 700,
              fontSize: 84,
              lineHeight: 1,
              opacity: clause === "INSERT" ? 0.25 + change * 0.75 : 1,
            }}
          >
            {sign}
          </div>
        );
      })}
    </div>
  );
};

/** The logo PNGs have wide transparent margins. This crops to the artwork. */
const LOGO = { w: 2657, x: 148, y: 190, aw: 2360, ah: 305 };
const Logo: React.FC<{ dark?: boolean; height?: number }> = ({ dark, height = 34 }) => {
  const k = height / LOGO.ah;
  return (
    <div style={{ width: LOGO.aw * k, height, overflow: "hidden", position: "relative", flexShrink: 0 }}>
      <Img
        src={staticFile(dark ? "databricks-news-dark.png" : "databricks-news-white.png")}
        style={{ position: "absolute", width: LOGO.w * k, left: -LOGO.x * k, top: -LOGO.y * k }}
      />
    </div>
  );
};

const Arrow: React.FC<{ color: string }> = ({ color }) => (
  <svg
    width="52"
    height="52"
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ position: "absolute", right: 14, top: H / 2 - 26 }}
  >
    <path d="M9 18l6-6-6-6" />
  </svg>
);

export const TitleSlide: React.FC<{ spec: ReleaseSpec; arrow?: boolean }> = ({
  spec,
  arrow,
}) => {
  const { title, clause } = spec;
  const t = CLAUSE_THEME[clause];
  const p = useProgress();
  const lines = title.headline.map((l) => l.toUpperCase());
  // The changed brick starts at 1300 px. Stop the headline 44 px before it.
  const size = fitDisplay(lines, 1160, 520, 1.1, 196);
  return (
    <AbsoluteFill style={{ background: t.bg, color: t.fg, overflow: "hidden" }}>
      <Bricks clause={clause} />
      <div
        style={{
          position: "absolute",
          left: 96,
          top: 84,
          bottom: 130,
          width: 1200,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            fontFamily: FONT.code,
            fontWeight: 600,
            fontSize: 32,
            color: clause === "INSERT" ? t.fg : "#E5484D",
            marginBottom: 20,
            whiteSpace: "nowrap",
          }}
        >
          {CLAUSE_TEXT[clause]}
        </div>
        <div
          style={{
            fontFamily: FONT.display,
            fontWeight: 700,
            fontSize: size,
            lineHeight: 1.1,
            letterSpacing: "-0.005em",
          }}
        >
          {lines.map((l) => (
            <div key={l} style={{ whiteSpace: "nowrap" }}>
              {l}
            </div>
          ))}
        </div>
        <div
          style={{
            fontFamily: FONT.body,
            fontWeight: 500,
            fontSize: 38,
            lineHeight: 1.4,
            maxWidth: 1040,
            marginTop: 26,
          }}
        >
          {title.sub}
        </div>
        {title.pill ? (
          <div style={{ marginTop: 34, ...rise(p(10)) }}>
            <span
              style={{
                display: "inline-block",
                fontFamily: FONT.code,
                fontVariantLigatures: "none",
                fontWeight: 600,
                fontSize: Math.min(36, Math.floor(1080 / (title.pill.length * 0.6))),
                whiteSpace: "pre",
                background: clause === "INSERT" ? "#FFFFFF" : RED,
                color: clause === "INSERT" ? RED : "#FFFFFF",
                borderRadius: 14,
                padding: "18px 32px",
              }}
            >
              {title.pill}
            </span>
          </div>
        ) : null}
      </div>
      <div
        style={{
          position: "absolute",
          left: 96,
          right: 96,
          bottom: 48,
          display: "flex",
          alignItems: "center",
          gap: 36,
          fontFamily: FONT.body,
          fontWeight: 600,
          fontSize: 28,
        }}
      >
        <Logo dark={clause === "DELETE"} height={30} />
        <span>
          {title.eyebrow} · {spec.status} · {spec.released}
        </span>
      </div>
      {arrow ? <Arrow color={clause === "DELETE" ? RED : "#FFFFFF"} /> : null}
    </AbsoluteFill>
  );
};

const Shell: React.FC<{
  spec: ReleaseSpec;
  slide: Slide;
  page?: string;
  arrow?: boolean;
  children: React.ReactNode;
}> = ({ spec, slide, page, arrow, children }) => {
  const c = usePalette();
  const p = useProgress();
  const dark = c.bg !== "#FFFFFF";
  const side = slide.side.map((l) => l.toUpperCase());
  return (
    <AbsoluteFill style={{ background: c.bg, flexDirection: "row" }}>
      <div
        style={{
          width: SIDEBAR,
          background: RED,
          color: "#FFFFFF",
          position: "relative",
          padding: "0 48px",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 60,
            left: 48,
            fontFamily: FONT.code,
            fontWeight: 600,
            fontSize: 24,
            lineHeight: 1.45,
          }}
        >
          {CLAUSE_TEXT[spec.clause].replace(" THEN ", "\nTHEN ").split("\n").map((l) => (
            <div key={l}>{l}</div>
          ))}
        </div>
        <div
          style={{
            fontFamily: FONT.display,
            fontWeight: 700,
            fontSize: fitDisplay(side, SIDEBAR - 96, 420, 1.12, 92),
            lineHeight: 1.12,
          }}
        >
          {side.map((l, i) => (
            <div key={l} style={{ whiteSpace: "nowrap", ...rise(p(i * 3, 10), 16) }}>
              {l}
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", left: 48, bottom: 48, fontFamily: FONT.body }}>
          <div style={{ fontWeight: 600, fontSize: 25 }}>{HASHTAG}</div>
          <div style={{ fontWeight: 500, fontSize: 23, marginTop: 6 }}>dailydatabricks.tips</div>
        </div>
      </div>
      <div style={{ flex: 1, position: "relative" }}>
        <div
          style={{
            position: "absolute",
            left: PAD,
            top: 56,
            width: CONTENT_W,
            height: H - 56 - FOOTER_H,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 30,
          }}
        >
          <div
            style={{
              fontFamily: FONT.display,
              fontWeight: 700,
              fontSize: fitDisplay([slide.heading.toUpperCase()], CONTENT_W, 90, 1.2, 60),
              lineHeight: 1.2,
              color: c.heading,
              whiteSpace: "nowrap",
              textTransform: "uppercase",
              marginBottom: 4,
              ...rise(p(2), 16),
            }}
          >
            {slide.heading}
          </div>
          {children}
          {slide.note ? (
            <div
              style={{
                background: RED,
                color: "#FFFFFF",
                borderRadius: 14,
                padding: "24px 34px",
                fontFamily: FONT.body,
                fontWeight: 600,
                fontSize: 31,
                lineHeight: 1.4,
                ...rise(p(34)),
              }}
            >
              {slide.note}
            </div>
          ) : null}
        </div>
        <div
          style={{
            position: "absolute",
            left: PAD,
            right: PAD,
            bottom: 34,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: FONT.body,
            fontWeight: 600,
            fontSize: 26,
            color: c.muted,
          }}
        >
          <span>{page ?? ""}</span>
          <Logo dark={!dark} height={26} />
        </div>
        {arrow ? <Arrow color={RED} /> : null}
      </div>
    </AbsoluteFill>
  );
};

const CodeCard: React.FC<{
  code: string;
  lang: Lang;
  width: number;
  height: number;
  highlight?: number[];
  maxSize?: number;
  startAt?: number;
  numbers?: boolean;
}> = ({ code, lang, width, height, highlight = [], maxSize = 35, startAt = 6, numbers = true }) => {
  const c = usePalette();
  const p = useProgress();
  const lines = code.replace(/\n+$/, "").split("\n");
  const gutter = numbers ? 62 : 0;
  const size = fit(lines, width - 72 - gutter, height - 96, 0.602, 1.56, maxSize);
  return (
    <div
      style={{
        width,
        boxSizing: "border-box",
        background: c.codeBg,
        borderRadius: 18,
        boxShadow: c.shadow,
        padding: "26px 0 28px",
        fontFamily: FONT.code,
        fontSize: size,
        lineHeight: 1.56,
        fontVariantLigatures: "none",
        color: c.text,
      }}
    >
      <div style={{ display: "flex", gap: 11, padding: "0 36px 18px" }}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{ width: 15, height: 15, borderRadius: "50%", border: `2px solid ${c.line}` }}
          />
        ))}
      </div>
      {lines.map((line, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            padding: "0 36px",
            whiteSpace: "pre",
            background: highlight.includes(i + 1) ? c.highlight : "transparent",
            opacity: p(startAt + i * 5, 8),
          }}
        >
          {numbers ? (
            <span style={{ width: gutter, color: c.line, flexShrink: 0 }}>{i + 1}</span>
          ) : null}
          <span>{highlightLine(line, lang, c)}</span>
        </div>
      ))}
    </div>
  );
};

const noteSpace = (note?: string) =>
  note ? 30 + 48 + Math.ceil(note.length / 66) * 44 : 0;

const Points: React.FC<{ slide: PointsSlide }> = ({ slide }) => {
  const c = usePalette();
  const p = useProgress();
  const two = slide.points.length > 4;
  const roomy = slide.points.length <= 3;
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: two ? "1fr 1fr" : "1fr",
        gap: 24,
      }}
    >
      {slide.points.map((pt, i) => (
        <div
          key={pt.title}
          style={{
            background: c.card,
            borderLeft: `8px solid ${RED}`,
            borderRadius: 14,
            padding: roomy ? "34px 36px" : "24px 34px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 30,
            ...rise(p(6 + i * 9)),
          }}
        >
          <div>
            <div
              style={{
                fontFamily: FONT.body,
                fontWeight: 600,
                fontSize: two ? 30 : 36,
                lineHeight: 1.3,
                color: c.text,
              }}
            >
              {pt.title}
            </div>
            {pt.text ? (
              <div
                style={{
                  fontFamily: FONT.body,
                  fontWeight: 400,
                  fontSize: two ? 26 : 30,
                  lineHeight: 1.42,
                  color: c.muted,
                  marginTop: 8,
                }}
              >
                {pt.text}
              </div>
            ) : null}
          </div>
          {pt.tag ? (
            <span
              style={{
                flexShrink: 0,
                background: RED,
                color: "#FFFFFF",
                fontFamily: FONT.display,
                fontWeight: 600,
                fontSize: 28,
                borderRadius: 10,
                padding: "10px 20px",
                textTransform: "uppercase",
              }}
            >
              {pt.tag}
            </span>
          ) : null}
        </div>
      ))}
    </div>
  );
};

const Code: React.FC<{ slide: CodeSlide }> = ({ slide }) => {
  const c = usePalette();
  const p = useProgress();
  const chips = slide.chips ?? [];
  const height = CONTENT_H - (chips.length ? 110 : 0) - noteSpace(slide.note) - 20;
  const lineCount = slide.code.split("\n").length;
  return (
    <>
      <CodeCard
        code={slide.code}
        lang={slide.lang}
        highlight={slide.highlight}
        width={CONTENT_W}
        height={height}
      />
      {chips.length ? (
        <div style={{ display: "flex", gap: 22 }}>
          {chips.map((chip, i) => (
            <div
              key={chip}
              style={{
                flex: 1,
                background: c.card,
                borderLeft: `7px solid ${RED}`,
                borderRadius: 12,
                padding: "20px 24px",
                fontFamily: FONT.body,
                fontWeight: 600,
                fontSize: 27,
                lineHeight: 1.3,
                color: c.text,
                display: "flex",
                alignItems: "center",
                ...rise(p(16 + lineCount * 5 + i * 5)),
              }}
            >
              {chip}
            </div>
          ))}
        </div>
      ) : null}
    </>
  );
};

const Table: React.FC<{ slide: TableSlide }> = ({ slide }) => {
  const c = usePalette();
  const p = useProgress();
  const all = [slide.columns, ...slide.rows];
  const widths = slide.columns.map((_, i) => Math.max(...all.map((r) => (r[i] ?? "").length)));
  const total = widths.reduce((a, b) => a + b, 0);
  const size = Math.min(
    38,
    Math.floor((CONTENT_W - slide.columns.length * 60) / (total * 0.605)),
    Math.floor((CONTENT_H - noteSpace(slide.note) - 40) / (all.length * 2.8)),
  );
  return (
    <div
      style={{
        borderRadius: 18,
        overflow: "hidden",
        boxShadow: c.shadow,
        background: c.codeBg,
        fontFamily: FONT.code,
        fontSize: size,
        fontVariantLigatures: "none",
        color: c.text,
      }}
    >
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ color: "#FFFFFF" }}>
            {slide.columns.map((col) => (
              <th
                key={col}
                style={{
                  textAlign: "left",
                  padding: "0.62em 30px",
                  fontWeight: 600,
                  whiteSpace: "pre",
                  // The shadow covers the hairline that Chrome leaves between cells.
                  background: INK,
                  boxShadow: `2px 0 0 ${INK}`,
                }}
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {slide.rows.map((row, i) => (
            <tr
              key={i}
              style={{
                background: slide.highlight?.includes(i) ? c.highlight : "transparent",
                borderTop: `2px solid ${c.card}`,
                opacity: p(10 + i * 8, 10),
              }}
            >
              {row.map((cell, j) => (
                <td
                  key={j}
                  style={{
                    padding: "0.62em 30px",
                    whiteSpace: "pre",
                    fontWeight: slide.highlight?.includes(i) ? 600 : 400,
                  }}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const Compare: React.FC<{ slide: CompareSlide }> = ({ slide }) => {
  const c = usePalette();
  const p = useProgress();
  const height = CONTENT_H / 2 - noteSpace(slide.note) / 2 - 80;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      {[slide.left, slide.right].map((side, i) => (
        <div key={side.label} style={rise(p(i * 26))}>
          <div style={{ display: "flex", alignItems: "center", gap: 22, marginBottom: 14 }}>
            <span
              style={{
                background: i === 0 ? INK : RED,
                color: "#FFFFFF",
                fontFamily: FONT.display,
                fontWeight: 600,
                fontSize: 27,
                borderRadius: 10,
                padding: "6px 18px",
                textTransform: "uppercase",
                whiteSpace: "nowrap",
              }}
            >
              {side.label}
            </span>
            {side.caption ? (
              <span style={{ fontFamily: FONT.body, fontWeight: 500, fontSize: 28, color: c.muted }}>
                {side.caption}
              </span>
            ) : null}
          </div>
          <CodeCard
            code={side.code}
            lang={slide.lang}
            width={CONTENT_W}
            height={height}
            maxSize={32}
            startAt={i * 26 + 4}
            numbers={false}
          />
        </div>
      ))}
    </div>
  );
};

export const ContentSlide: React.FC<{
  spec: ReleaseSpec;
  slide: Slide;
  page?: string;
  arrow?: boolean;
}> = ({ spec, slide, page, arrow }) => {
  const Visual = slide.kind === "visual" ? VISUALS[slide.visual] : null;
  if (slide.kind === "visual" && !Visual) {
    throw new Error(`Unknown visual: ${slide.visual}`);
  }
  return (
    <Shell spec={spec} slide={slide} page={page} arrow={arrow}>
      {slide.kind === "points" ? <Points slide={slide} /> : null}
      {slide.kind === "code" ? <Code slide={slide} /> : null}
      {slide.kind === "table" ? <Table slide={slide} /> : null}
      {slide.kind === "compare" ? <Compare slide={slide} /> : null}
      {Visual ? <Visual /> : null}
    </Shell>
  );
};

export const CtaSlide: React.FC<{ spec: ReleaseSpec }> = ({ spec }) => {
  const p = useProgress();
  const lines = spec.cta.headline.map((l) => l.toUpperCase());
  return (
    <AbsoluteFill
      style={{
        background: RED,
        color: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: FONT.display,
          fontWeight: 700,
          fontSize: fitDisplay(lines, 1600, 360, 1.12, 168),
          lineHeight: 1.12,
          ...rise(p(0)),
        }}
      >
        {lines.map((l) => (
          <div key={l} style={{ whiteSpace: "nowrap" }}>
            {l}
          </div>
        ))}
      </div>
      {spec.cta.code ? (
        <div
          style={{
            fontFamily: FONT.code,
            fontVariantLigatures: "none",
            fontWeight: 500,
            fontSize: Math.min(42, Math.floor(1500 / (spec.cta.code.length * 0.602))),
            marginTop: 30,
            whiteSpace: "pre",
            ...rise(p(6)),
          }}
        >
          {spec.cta.code}
        </div>
      ) : null}
      <div
        style={{
          marginTop: 52,
          background: "#FFFFFF",
          color: RED,
          borderRadius: 16,
          padding: "22px 44px",
          fontFamily: FONT.body,
          fontWeight: 700,
          fontSize: 44,
          ...rise(p(12)),
        }}
      >
        dailydatabricks.tips/s/{spec.slug}
      </div>
      <div style={{ marginTop: 40, fontFamily: FONT.body, fontWeight: 600, fontSize: 36, ...rise(p(18)) }}>
        A release a day, all January: {HASHTAG}
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 60,
          display: "flex",
          alignItems: "center",
          gap: 26,
          fontFamily: FONT.body,
          fontWeight: 500,
          fontSize: 28,
        }}
      >
        <span>Sign up to the newsletter</span>
        <Logo height={36} />
      </div>
    </AbsoluteFill>
  );
};
