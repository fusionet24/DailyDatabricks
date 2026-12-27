import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { CAROUSEL_COLORS as C } from "../../lib/constants";
import { FONTS } from "../../lib/fonts";

// Each existing Remotion composition still exports one frame per page.
const series = {
  source: ["PySpark", "Python data sources", 6],
  patterns: ["Delta Lake", "delta-rs recipes", 6],
  delta: ["Delta Lake", "Meet delta-rs", 6],
  engines: ["Delta Lake", "Spark or delta-rs?", 6],
  hashing: ["PySpark", "Row fingerprints", 5],
  events: ["Notebooks", "IPython events", 5],
  widgets: ["Notebooks", "IPython widgets", 5],
  serverless: ["Compute", "Serverless", 6],
  tellr: ["Databricks Apps", "TellR", 6],
  tls: ["Connectivity", "TLS certificates", 6],
  txn: ["Databricks SQL", "Transactions", 6],
  windows: ["Data engineering", "Window functions", 5],
} as const;

type Series = keyof typeof series;
const number = (n: number) => String(n).padStart(2, "0");
const mono: React.CSSProperties = {
  font: `500 24px/1.4 ${FONTS.code}`, textTransform: "uppercase", letterSpacing: 1.2,
};
const row: React.CSSProperties = { display: "flex", alignItems: "center" };
const across: React.CSSProperties = { ...row, justifyContent: "space-between" };

const Frame: React.FC<{ deck: Series; page: number; children: React.ReactNode }> = ({
  deck, page, children,
}) => {
  const [category, name, total] = series[deck];
  const end = page === total;
  const ink = end ? C.paper : C.textBlack;
  const rule = end ? "#40434E" : C.rule;
  const muted = end ? "#C1C7D1" : C.slate;

  return (
    <AbsoluteFill style={{
      backgroundColor: end ? C.textBlack : C.paper, color: ink, fontFamily: FONTS.body,
      display: "grid", gridTemplateRows: "132px 1fr 106px", padding: "0 90px", boxSizing: "border-box",
    }}>
      <header style={{ ...across, borderBottom: `2px solid ${rule}` }}>
        <div style={{ ...row, gap: 18, fontSize: 34, fontWeight: 700, letterSpacing: -1.6 }}>
          <Img src={staticFile("mark.svg")} style={{ width: 56, height: 52 }} />
          Daily Databricks
        </div>
        <div style={{ ...row, ...mono, gap: 24 }}>
          <span style={{ color: muted }}>{category}</span>
          <span style={{ color: C.bgRed }}>/</span>{name}
        </div>
      </header>
      <div style={{ ...row, gap: 72 }}>{children}</div>
      <footer style={{ ...across, borderTop: `2px solid ${rule}` }}>
        <div style={{ ...row, gap: 26, fontSize: 26 }}>
          <strong>dailydatabricks.tips</strong>
          <span style={{ color: muted }}>Scott Bell</span>
        </div>
        <div style={{ ...row, gap: 28 }}>
          <div style={{ ...row, gap: 7 }}>
            {Array.from({ length: total }, (_, i) => (
              <div key={i} style={{ width: 46, height: 7, background: i < page ? C.bgRed : rule }} />
            ))}
          </div>
          <span style={mono}>{number(page)} / {number(total)}</span>
          {!end && (
            <svg width="44" height="32" viewBox="0 0 44 32" fill="none" stroke={C.bgRed} strokeWidth="4">
              <path d="M1 16h39M26 2l14 14-14 14" />
            </svg>
          )}
        </div>
      </footer>
    </AbsoluteFill>
  );
};

const Label: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ ...mono, ...row, gap: 18, color: C.redText, marginBottom: 30 }}>
    <span style={{ height: 4, width: 38, background: C.bgRed }} />{children}
  </div>
);

interface CoverProps {
  deck: Series;
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  layers: [string, string, string];
}

// Explode the three planes of the masthead and label them in reading order.
export const Cover: React.FC<CoverProps> = ({ deck, eyebrow, title, accent, description, layers }) => (
  <Frame deck={deck} page={1}>
    <div style={{ width: 900 }}>
      <Label>{eyebrow}</Label>
      <h1 style={{
        margin: 0, fontFamily: FONTS.heading, fontSize: 100, fontWeight: 700,
        lineHeight: 1.09, letterSpacing: -5, textWrap: "balance",
      }}>
        {title}<br /><span style={{ color: C.redText }}>{accent}</span>
      </h1>
      <p style={{ margin: "42px 0 0", fontSize: 36, color: C.slate, lineHeight: 1.48, maxWidth: 850 }}>
        {description}
      </p>
    </div>
    <svg width="768" height="740" viewBox="0 0 768 740" role="img" aria-label={layers.join(", ")}>
      <defs>
        <pattern id="dd-grid" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.7" fill="#D6D6D8" />
        </pattern>
      </defs>
      <rect width="768" height="740" fill="url(#dd-grid)" />
      <path d="M78 169v412M482 169v412M280 86v412" fill="none" stroke="#999FAC" strokeDasharray="7 8" strokeWidth="2.5" />
      {layers.map((label, i) => {
        const [top, left, right] = [
          ["#FF504D", C.bgRed, "#B80F22"],
          ["#FFFFFF", "#E0E2E6", "#B7BCC4"],
          ["#565B67", "#323743", C.textBlack],
        ][i];
        return (
          <g key={i} transform={`translate(0 ${165 + i * 185})`}>
            <path d="M78 0l202 78v44L78 44z" fill={left} />
            <path d="M280 78L482 0v44l-202 78z" fill={right} />
            <path d="M78 0l202-78L482 0 280 78z" fill={top} stroke={i === 1 ? C.rule : top} strokeWidth="2" />
            <path d="M125 0l155-60L435 0 280 60z M202 -30l156 60M280 -60l155 60M358 -30L202 30" stroke={i === 1 ? "#BCC0C8" : "#FFFFFF"} opacity=".4" fill="none" strokeWidth="2" />
            <path d="M492 20h42" stroke={C.slate} strokeWidth="2" />
            <circle cx="492" cy="20" r="5" fill={C.slate} />
            <text x="552" y="5" fontSize="23" fontFamily={FONTS.code} fill={C.redText}>{number(i+1)}</text>
            <text x="552" y="41" fontSize="29" fontFamily={FONTS.heading} fontWeight="700" fill={C.textBlack}>{label}</text>
          </g>
        );
      }).reverse()}
    </svg>
  </Frame>
);

interface Lesson {
  deck: Series;
  page: number;
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}

export const CarouselLayout: React.FC<Lesson> = ({ deck, page, eyebrow, title, description, children }) => (
  <Frame deck={deck} page={page}>
    <div style={{ width: 600 }}>
      <Label>{eyebrow}</Label>
      <h2 style={{ fontSize: 71, lineHeight: 1.1, letterSpacing: -3.4, margin: 0, textWrap: "balance" }}>
        {title}
      </h2>
      <p style={{ color: C.slate, fontSize: 32, lineHeight: 1.5, margin: "36px 0 0" }}>
        {description}
      </p>
    </div>
    <div style={{ flex: 1, minWidth: 0 }}>{children}</div>
  </Frame>
);

type Pair = [string, string];

export const Steps: React.FC<{ items: Pair[] }> = ({ items }) => (
  <div>
    {items.map(([label, text], i) => (
      <div key={label} style={{
        display: "grid", gridTemplateColumns: "82px 1fr", gap: 16,
        padding: items.length > 3 ? "23px 0" : "32px 0",
        borderTop: `2px solid ${i === 0 ? C.textBlack : C.rule}`,
      }}>
        <div style={{ ...mono, color: C.redText, fontSize: 32 }}>{number(i + 1)}</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 35, lineHeight: 1.28, letterSpacing: -1 }}>{label}</div>
          <div style={{ marginTop: 8, color: C.slate, fontSize: 28, lineHeight: 1.42 }}>{text}</div>
        </div>
      </div>
    ))}
  </div>
);

interface GridProps {
  columns: string[];
  rows: string[][];
  highlight?: number;
  note?: string;
}

// Keep example values aligned even when the surrounding paragraph font changes.
export const Result: React.FC<GridProps> = ({ columns, rows, highlight, note }) => (
  <>
    <table style={{ borderCollapse: "collapse", width: "100%", fontFamily: FONTS.code, fontSize: 27 }}>
      <thead style={{ color: C.paper, background: C.textBlack }}>
        <tr>{columns.map(col => <th key={col} style={{ textAlign: "left", padding: "22px 24px", fontWeight: 500 }}>{col}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((cells, i) => (
          <tr key={i} style={{
            borderBottom: `2px solid ${C.rule}`, background: i === highlight ? "#FCE8E6" : C.cardBg,
            fontWeight: i === highlight ? 700 : 400, color: i === highlight ? C.redText : C.textBlack,
          }}>
            {cells.map((cell, j) => <td key={j} style={{ padding: "25px 24px" }}>{cell}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
    {note && <Note>{note}</Note>}
  </>
);

export const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ borderLeft: `6px solid ${C.bgRed}`, paddingLeft: 22, marginTop: 32, fontSize: 27, lineHeight: 1.45 }}>{children}</div>
);

interface RecapProps {
  deck: Series;
  title: string;
  action: string;
  checks: [string, string, string];
}

export const Recap: React.FC<RecapProps> = ({ deck, title, action, checks }) => (
  <Frame deck={deck} page={series[deck][2]}>
    <div style={{ width: 860 }}>
      <div style={{ ...mono, color: "#FF8E91" }}>Try it yourself</div>
      <h2 style={{ fontSize: 84, lineHeight: 1.1, letterSpacing: -4, margin: "28px 0", textWrap: "balance" }}>{title}</h2>
      <p style={{ fontSize: 33, color: "#CCD0DC", lineHeight: 1.5, margin: "32px 0" }}>{action}</p>
      <div style={{ fontSize: 26, color: "#FFAAA6" }}>Newsletter · databricks.news</div>
    </div>
    <div style={{ flex: 1 }}>
      {checks.map(text => (
        <div key={text} style={{ ...row, gap: 28, borderTop: "2px solid #40434E", padding: "42px 0" }}>
          <svg width="46" height="46" viewBox="0 0 46 46" style={{ flexShrink: 0 }}>
            <rect x="2" y="2" width="42" height="42" rx="10" fill={C.bgRed} />
            <path d="M12 23l8 8 15-17" fill="none" stroke="white" strokeWidth="4" />
          </svg>
          <span style={{ fontSize: 33, lineHeight: 1.4 }}>{text}</span>
        </div>
      ))}
    </div>
  </Frame>
);
