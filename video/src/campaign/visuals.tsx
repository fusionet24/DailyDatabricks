import React from "react";
import { FONT } from "./fonts";
import { highlightLine } from "./highlight";
import { RED, rise, usePalette, useProgress } from "./theme";
import type { Lang } from "./types";

/*
 * Animated diagrams for videos. Each one fills the content area, about
 * 1308 x 760, and reaches its final state within roughly 7 seconds.
 */

const GREEN = "#4CAF50";
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** A code line that swaps to the latest step whose start frame has passed. */
const Statement: React.FC<{
  steps: Array<{ at: number; code: string }>;
  lang?: Lang;
}> = ({ steps, lang = "sql" }) => {
  const c = usePalette();
  const p = useProgress();
  const active = steps.reduce((acc, s, i) => (p(s.at, 1) >= 1 ? i : acc), 0);
  const step = steps[active];
  return (
    <div
      style={{
        background: c.card,
        borderLeft: `8px solid ${RED}`,
        borderRadius: 14,
        padding: "22px 32px",
        fontFamily: FONT.code,
        fontVariantLigatures: "none",
        fontSize: Math.min(34, Math.floor(1230 / (Math.max(...steps.map((s) => s.code.length)) * 0.602))),
        lineHeight: 1.4,
        whiteSpace: "pre",
        color: c.text,
      }}
    >
      <span key={active} style={{ opacity: p(step.at, 8) }}>
        {highlightLine(step.code, lang, c)}
      </span>
    </div>
  );
};

const Label: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({
  children,
  style,
}) => {
  const c = usePalette();
  return (
    <div style={{ fontFamily: FONT.body, fontWeight: 500, fontSize: 28, color: c.muted, ...style }}>
      {children}
    </div>
  );
};

const Tag: React.FC<{ color?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({
  color = RED,
  children,
  style,
}) => (
  <span
    style={{
      background: color,
      color: "#FFFFFF",
      fontFamily: FONT.display,
      fontWeight: 600,
      fontSize: 26,
      borderRadius: 10,
      padding: "6px 18px",
      textTransform: "uppercase",
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {children}
  </span>
);

/** DROP CASCADE removes the tree. Each UNDROP restores one level only. */
const UndropTree: React.FC = () => {
  const c = usePalette();
  const p = useProgress();
  const drop = p(34, 12);
  const node = (label: string, back: number | null, w: number) => {
    const alive = Math.max(1 - drop, back === null ? 0 : p(back, 12));
    return (
      <div
        style={{
          width: w,
          boxSizing: "border-box",
          padding: "28px 0",
          textAlign: "center",
          borderRadius: 14,
          fontFamily: FONT.code,
          fontWeight: 600,
          fontSize: 32,
          position: "relative",
          color: alive > 0.5 ? "#FFFFFF" : c.line,
          border: `3px ${alive > 0.5 ? "solid" : "dashed"} ${alive > 0.5 ? (back !== null && drop === 1 ? GREEN : c.line) : c.line}`,
          background: alive > 0.5 ? c.card : c.bg,
        }}
      >
        {label}
      </div>
    );
  };
  return (
    <>
      <Statement
        steps={[
          { at: 0, code: "DROP CATALOG sales CASCADE;" },
          { at: 74, code: "UNDROP CATALOG sales;" },
          { at: 124, code: "UNDROP SCHEMA sales.finance;" },
          { at: 174, code: "UNDROP TABLE sales.finance.invoices;" },
        ]}
      />
      <div style={{ position: "relative", marginTop: 14 }}>
        <svg
          width={1308}
          height={470}
          style={{ position: "absolute", left: 0, top: 0 }}
          stroke={c.line}
          strokeWidth={3}
          fill="none"
        >
          <path d="M654 92 V126 M327 126 H981 M327 126 V160 M981 126 V160" />
          <path d="M327 252 V286 M158 286 H496 M158 286 V320 M496 286 V320" />
          <path d="M981 252 V286 M812 286 H1150 M812 286 V320 M1150 286 V320" />
        </svg>
        <div style={{ position: "relative", height: 420 }}>
          <div style={{ position: "absolute", left: 484, top: 0 }}>{node("sales", 80, 340)}</div>
          <div style={{ position: "absolute", left: 167, top: 160 }}>{node("finance", 130, 320)}</div>
          <div style={{ position: "absolute", left: 821, top: 160 }}>{node("ops", null, 320)}</div>
          <div style={{ position: "absolute", left: 8, top: 320 }}>{node("invoices", 180, 300)}</div>
          <div style={{ position: "absolute", left: 346, top: 320 }}>{node("payments", null, 300)}</div>
          <div style={{ position: "absolute", left: 662, top: 320 }}>{node("tickets", null, 300)}</div>
          <div style={{ position: "absolute", left: 1000, top: 320 }}>{node("shifts", null, 300)}</div>
        </div>
      </div>
      <div style={rise(p(200))}>
        <Label>Restore top down: catalog, then each schema, then each table.</Label>
      </div>
    </>
  );
};

/** The meter readings from the BIN BY post, split at every half hour. */
const BinSplit: React.FC = () => {
  const c = usePalette();
  const p = useProgress();
  const W = 1200;
  const x = (minute: number) => (minute / 90) * W;
  const split = p(76, 24);
  const readings = [
    { label: "A  6.0", top: 96, parts: [{ from: 0, to: 30, v: "6.0", r: "" }] },
    {
      label: "A  8.0",
      top: 226,
      parts: [
        { from: 30, to: 60, v: "6.0", r: "0.75" },
        { from: 60, to: 70, v: "2.0", r: "0.25" },
      ],
    },
    {
      label: "B  12.0",
      top: 356,
      parts: [
        { from: 15, to: 30, v: "3.0", r: "0.25" },
        { from: 30, to: 60, v: "6.0", r: "0.5" },
        { from: 60, to: 75, v: "3.0", r: "0.25" },
      ],
    },
  ];
  const totals = ["9.0", "12.0", "5.0"];
  const bar = (from: number, to: number, top: number, text: string, gap: number) => (
    <div
      style={{
        position: "absolute",
        left: x(from) + gap,
        width: x(to) - x(from) - gap * 2,
        top,
        height: 78,
        background: top < 356 ? "#5B6079" : RED,
        borderRadius: 12,
        color: "#FFFFFF",
        fontFamily: FONT.code,
        fontWeight: 700,
        fontSize: 32,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        whiteSpace: "pre",
      }}
    >
      {text}
    </div>
  );
  return (
    <div style={{ position: "relative", height: 720, width: W, marginLeft: 40 }}>
      {["09:00", "09:30", "10:00", "10:30"].map((time, i) => (
        <React.Fragment key={time}>
          <div
            style={{
              position: "absolute",
              left: x(i * 30) - 1.5,
              top: 50,
              width: 3,
              height: 640 * p(i * 5, 14),
              background: c.line,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: x(i * 30) - 60,
              width: 120,
              top: 4,
              textAlign: "center",
              fontFamily: FONT.code,
              fontSize: 27,
              color: c.text,
              opacity: p(i * 5),
            }}
          >
            {time}
          </div>
        </React.Fragment>
      ))}
      {readings.map((r, row) => (
        <div key={r.label} style={{ opacity: p(16 + row * 10) }}>
          {split < 0.02
            ? bar(r.parts[0].from, r.parts[r.parts.length - 1].to, r.top, r.label, 4)
            : r.parts.map((part, i) => (
                <React.Fragment key={part.from}>
                  {bar(part.from, part.to, r.top, part.v, 4 + 2 * split)}
                  <div
                    style={{
                      position: "absolute",
                      left: x(part.from),
                      width: x(part.to) - x(part.from),
                      top: r.top + 82,
                      textAlign: "center",
                      fontFamily: FONT.code,
                      fontSize: 25,
                      color: c.muted,
                      opacity: p(94 + i * 6),
                    }}
                  >
                    {part.r ? `x ${part.r}` : ""}
                  </div>
                </React.Fragment>
              ))}
        </div>
      ))}
      {totals.map((total, i) => (
        <div
          key={total}
          style={{
            position: "absolute",
            left: x(i * 30) + 6,
            width: x(30) - 12,
            top: 522,
            height: 146,
            borderRadius: 12,
            background: c.card,
            borderTop: `8px solid ${GREEN}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT.code,
            color: c.text,
            ...rise(p(130 + i * 8)),
          }}
        >
          <span style={{ fontWeight: 700, fontSize: 50 }}>{total}</span>
          <span style={{ fontSize: 25, color: c.muted }}>sum(kwh)</span>
        </div>
      ))}
    </div>
  );
};

/** One VARIANT document edited by one function after another. */
const VariantEdits: React.FC = () => {
  const c = usePalette();
  const p = useProgress();
  const ops = [
    { at: 30, code: "variant_set(doc, '$.status', 'paid')" },
    { at: 80, code: "variant_insert(doc, '$.items[1]', 'cap')" },
    { at: 130, code: "variant_array_append(doc, '$.items', 'nib')" },
    { at: 180, code: "variant_delete(doc, '$.email')" },
  ];
  const on = ops.map((o) => p(o.at + 8, 10));
  const items = `  "items": ["pen", ${on[1] > 0.5 ? '"cap", ' : ""}"ink"${on[2] > 0.5 ? ', "nib"' : ""}],`;
  const line = (content: string, hot: number, gone = 0, key = content) => (
    <div
      key={key}
      style={{
        whiteSpace: "pre",
        padding: "3px 30px",
        opacity: 1 - gone * 0.65,
        textDecoration: gone > 0.5 ? "line-through" : "none",
        background: hot > 0 ? c.highlight : "transparent",
      }}
    >
      {highlightLine(content, "json", c)}
    </div>
  );
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 34 }}>
      <div
        style={{
          background: c.codeBg,
          borderRadius: 18,
          boxShadow: c.shadow,
          padding: "26px 0",
          fontFamily: FONT.code,
          fontVariantLigatures: "none",
          fontSize: 34,
          lineHeight: 1.5,
          color: c.text,
        }}
      >
        {line("{", 0)}
        {line('  "email": "ada@example.com",', on[3], on[3])}
        {line('  "id": 17,', 0)}
        {line(items, Math.max(on[1], on[2]), 0, "items")}
        {line(on[0] > 0.5 ? '  "status": "paid"' : '  "status": "new"', on[0], 0, "status")}
        {line("}", 0)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 14 }}>
        {ops.map((o, i) => (
          <div
            key={o.code}
            style={{
              borderLeft: `8px solid ${on[i] > 0.5 ? GREEN : c.line}`,
              background: c.card,
              borderRadius: 10,
              padding: "12px 26px",
              fontFamily: FONT.code,
              fontVariantLigatures: "none",
              fontSize: 29,
              color: c.text,
              opacity: 0.4 + 0.6 * p(o.at, 8),
            }}
          >
            {highlightLine(o.code, "sql", c)}
          </div>
        ))}
      </div>
    </div>
  );
};

/** Each micro-batch keeps one row per user. Nothing crosses the boundary. */
const MicroBatches: React.FC = () => {
  const c = usePalette();
  const p = useProgress();
  const batches = [
    [
      { user: "u1", status: "started", keep: false },
      { user: "u1", status: "completed", keep: true },
      { user: "u2", status: "started", keep: true },
    ],
    [
      { user: "u1", status: "completed", keep: true },
      { user: "u3", status: "started", keep: false },
      { user: "u3", status: "completed", keep: true },
    ],
  ];
  return (
    <>
      <div style={{ display: "flex", gap: 40 }}>
        {batches.map((rows, i) => {
          const at = 8 + i * 84;
          const cut = p(at + 40, 10);
          return (
            <div
              key={i}
              style={{
                flex: 1,
                background: c.card,
                borderRadius: 18,
                padding: "26px 30px 32px",
                ...rise(p(at)),
              }}
            >
              <div style={{ fontFamily: FONT.code, fontWeight: 700, fontSize: 36, color: c.text, marginBottom: 22 }}>
                batch {i}
              </div>
              {rows.map((r, j) => (
                <div
                  key={j}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 16,
                    padding: "20px 26px",
                    borderRadius: 12,
                    fontFamily: FONT.code,
                    fontWeight: 600,
                    fontSize: 34,
                    color: "#FFFFFF",
                    background: cut > 0.5 && r.keep ? "#2E6B33" : cut > 0.5 ? "transparent" : "#5B6079",
                    border: `3px ${cut > 0.5 && !r.keep ? `dashed ${c.line}` : "solid transparent"}`,
                    opacity: p(at + 8 + j * 7, 8) * (r.keep ? 1 : 1 - 0.45 * cut),
                    textDecoration: cut > 0.5 && !r.keep ? "line-through" : "none",
                  }}
                >
                  <span>
                    {r.user}  {r.status}
                  </span>
                  <span style={{ fontSize: 27, opacity: cut }}>rn = {r.keep ? 1 : 2}</span>
                </div>
              ))}
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 24, ...rise(p(176)) }}>
        <Tag color={GREEN}>State carried over: none</Tag>
        <Label>A key from batch 0 can appear again in batch 1.</Label>
      </div>
    </>
  );
};

/** A dry run reads the footers and reports. The files stay where they are. */
const DryRunFiles: React.FC = () => {
  const c = usePalette();
  const p = useProgress();
  const COLS = 12;
  const total = 48;
  const rewrite = new Set([3, 4, 9, 17, 22, 23, 30, 31, 36, 41, 44, 47]);
  const scanned = Math.floor(p(20, 120) * total);
  const hits = [...rewrite].filter((i) => i < scanned).length;
  const stat = (label: string, value: string | number, color: string) => (
    <div style={{ flex: 1, background: c.card, borderLeft: `8px solid ${color}`, borderRadius: 14, padding: "20px 28px" }}>
      <div style={{ fontFamily: FONT.code, fontSize: 25, color: c.muted }}>{label}</div>
      <div style={{ fontFamily: FONT.code, fontWeight: 700, fontSize: 50, color: c.text }}>{value}</div>
    </div>
  );
  return (
    <>
      <Statement steps={[{ at: 0, code: "ALTER TABLE orders REPLACE PARTITIONED BY WITH CLUSTER BY DRY RUN;" }]} />
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${COLS}, 1fr)`, gap: 14 }}>
        {Array.from({ length: total }, (_, i) => {
          const seen = i < scanned;
          const hot = seen && rewrite.has(i);
          return (
            <div
              key={i}
              style={{
                height: 74,
                borderRadius: 10,
                background: hot ? RED : seen ? "#5B6079" : c.card,
                border: `3px solid ${i === scanned ? "#FFFFFF" : "transparent"}`,
                boxSizing: "border-box",
              }}
            />
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 24 }}>
        {stat("filesTotal.numFiles", scanned, c.line)}
        {stat("filesRewrite.numFiles", hits, RED)}
        <div style={{ flex: 1, opacity: p(150) }}>{stat("files modified", 0, GREEN)}</div>
      </div>
    </>
  );
};

/** all-apis opens every door. A scoped token opens the ones it needs. */
const TokenScopes: React.FC = () => {
  const c = usePalette();
  const p = useProgress();
  const apis = ["sql", "jobs", "clusters", "pipelines", "secrets", "files", "workspace", "unity-catalog", "model-serving"];
  const keep = new Set(["sql", "jobs"]);
  const narrow = p(96, 14);
  return (
    <>
      <Statement
        lang="text"
        steps={[
          { at: 0, code: "token scope:  all-apis" },
          { at: 96, code: "token scope:  sql, jobs" },
        ]}
      />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
        {apis.map((a, i) => {
          const open = keep.has(a) || narrow < 0.5;
          return (
            <div
              key={a}
              style={{
                height: 132,
                borderRadius: 16,
                boxSizing: "border-box",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 28px",
                fontFamily: FONT.code,
                fontWeight: 600,
                fontSize: 30,
                color: open ? "#FFFFFF" : c.line,
                background: open ? (narrow > 0.5 ? "#2E6B33" : RED) : "transparent",
                border: `3px ${open ? "solid transparent" : `dashed ${c.line}`}`,
                ...rise(p(14 + i * 5)),
              }}
            >
              <span>{a}</span>
              <span style={{ fontSize: 24, fontFamily: FONT.body }}>{open ? "open" : "closed"}</span>
            </div>
          );
        })}
      </div>
      <div style={rise(p(130))}>
        <Label>A leaked token reaches only the APIs in its scopes.</Label>
      </div>
    </>
  );
};

/** A run triggered at 01:30 UTC on January 5, 2027, shifted by a duration. */
const DateShift: React.FC = () => {
  const c = usePalette();
  const p = useProgress();
  const days = [29, 30, 31, 1, 2, 3, 4, 5, 6];
  const run = days.indexOf(5);
  const steps = [
    { at: 40, code: "{{(job.trigger.time - 1.day).iso_date}}", day: 4, out: "2027-01-04" },
    { at: 130, code: "{{(job.trigger.time - 1.week).iso_date}}", day: 29, out: "2026-12-29" },
  ];
  const s = steps[p(steps[1].at, 1) >= 1 ? 1 : 0];
  const move = p(s.at + 10, 26);
  const cell = 1308 / days.length;
  const idx = mix(run, days.indexOf(s.day), move);
  const started = p(s.at, 1) >= 1;
  return (
    <>
      <Statement steps={[{ at: 0, code: "{{job.trigger.time.iso_date}}" }, ...steps]} lang="text" />
      <div style={{ position: "relative", height: 300 }}>
        <Label style={{ marginBottom: 18 }}>Triggered at 01:30 UTC on January 5, 2027</Label>
        <div style={{ display: "flex" }}>
          {days.map((d, i) => (
            <div key={d} style={{ width: cell, padding: 6, boxSizing: "border-box", opacity: p(6 + i * 3) }}>
              <div
                style={{
                  height: 150,
                  borderRadius: 14,
                  background: i === run ? "#5B6079" : c.card,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT.display,
                  fontWeight: 700,
                  fontSize: 58,
                  lineHeight: 1.1,
                  color: c.text,
                }}
              >
                <span style={{ fontFamily: FONT.code, fontWeight: 500, fontSize: 24, color: c.muted }}>
                  {d > 6 ? "Dec" : "Jan"}
                </span>
                {d}
              </div>
            </div>
          ))}
        </div>
        <div
          style={{
            position: "absolute",
            top: 58,
            left: idx * cell + 2,
            width: cell - 4,
            height: 162,
            borderRadius: 18,
            border: `7px solid ${RED}`,
            boxSizing: "border-box",
            opacity: p(28),
          }}
        />
        <div style={{ position: "absolute", left: run * cell, top: 236, width: cell, textAlign: "center" }}>
          <Label style={{ fontWeight: 600 }}>run</Label>
        </div>
      </div>
      <div
        style={{
          background: c.card,
          borderTop: `8px solid ${GREEN}`,
          borderRadius: 14,
          padding: "24px 32px",
          fontFamily: FONT.code,
          fontWeight: 700,
          fontSize: 54,
          color: c.text,
        }}
      >
        {started ? (move > 0.95 ? s.out : "\u2026") : "2027-01-05"}
      </div>
    </>
  );
};

/** Any active trigger starts a run. One of them is paused. */
const TriggerFan: React.FC = () => {
  const c = usePalette();
  const p = useProgress();
  const triggers = [
    { name: "Schedule", detail: "daily at 06:00", fire: 60 },
    { name: "Schedule", detail: "Sundays at 22:00", fire: null },
    { name: "File arrival", detail: "landing volume", fire: 110 },
    { name: "Table update", detail: "main.sales.orders_raw", fire: 160 },
    { name: "File arrival", detail: "backfill volume", paused: true, fire: null },
  ];
  const runs = triggers.filter((t) => t.fire !== null && p((t.fire as number) + 22, 1) >= 1).length;
  return (
    <div style={{ position: "relative", height: 730 }}>
      {triggers.map((t, i) => {
        const y = i * 146;
        const hot = t.fire !== null ? p(t.fire, 10) * (1 - p(t.fire + 34, 14)) : 0;
        const travel = t.fire !== null ? p(t.fire, 22) : 0;
        return (
          <React.Fragment key={i}>
            <svg style={{ position: "absolute", left: 560, top: 0 }} width={330} height={730}>
              <path
                d={`M0 ${y + 62} C 160 ${y + 62}, 170 354, 330 354`}
                fill="none"
                stroke={t.paused ? c.card : hot > 0.1 ? RED : c.line}
                strokeWidth={hot > 0.1 ? 8 : 4}
                strokeDasharray={t.paused ? "12 12" : undefined}
                opacity={p(10 + i * 6)}
              />
            </svg>
            <div
              style={{
                position: "absolute",
                left: 0,
                top: y,
                width: 560,
                height: 124,
                boxSizing: "border-box",
                borderRadius: 14,
                padding: "18px 28px",
                background: hot > 0.1 ? RED : c.card,
                opacity: (t.paused ? 0.55 : 1) * p(6 + i * 6),
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ fontFamily: FONT.body, fontWeight: 600, fontSize: 32, color: "#FFFFFF" }}>{t.name}</div>
                <div style={{ fontFamily: FONT.code, fontSize: 25, color: hot > 0.1 ? "#FFFFFF" : c.muted }}>{t.detail}</div>
              </div>
              {t.paused ? <Tag color={c.line}>Paused</Tag> : null}
            </div>
            {travel > 0 && travel < 1 ? (
              <div
                style={{
                  position: "absolute",
                  left: 560 + 330 * travel - 12,
                  top: mix(y + 62, 354, travel * travel * (3 - 2 * travel)) - 12,
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  background: "#FFFFFF",
                }}
              />
            ) : null}
          </React.Fragment>
        );
      })}
      <div
        style={{
          position: "absolute",
          left: 890,
          top: 232,
          width: 400,
          height: 244,
          boxSizing: "border-box",
          borderRadius: 18,
          background: c.card,
          borderTop: `10px solid ${GREEN}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: FONT.code,
          color: c.text,
        }}
      >
        <span style={{ fontWeight: 600, fontSize: 32 }}>refresh-orders</span>
        <span style={{ fontWeight: 700, fontSize: 76, lineHeight: 1.25 }}>{runs}</span>
        <span style={{ fontSize: 27, color: c.muted }}>runs started</span>
      </div>
    </div>
  );
};

/** Repair while the long task runs, instead of after it. */
const RepairTimeline: React.FC = () => {
  const c = usePalette();
  const p = useProgress();
  const X0 = 190;
  const X = 1308 - X0;
  // Task units: ingest 0-2, clean fails 2-3, train 2-9, repaired clean takes 1, report takes 1.
  const x = (u: number) => X0 + (u / 11.4) * X;
  const now = p(16, 150) * 11.4;
  const block = (from: number, to: number, y: number, label: string, bg: string) => {
    const w = Math.max(0, Math.min(now, to) - from);
    if (w <= 0) return null;
    return (
      <div
        key={label + y}
        style={{
          position: "absolute",
          left: x(from),
          top: y,
          width: x(from + w) - x(from) - 5,
          height: 62,
          borderRadius: 10,
          background: bg,
          color: "#FFFFFF",
          fontFamily: FONT.code,
          fontWeight: 600,
          fontSize: 24,
          display: "flex",
          alignItems: "center",
          paddingLeft: 9,
          boxSizing: "border-box",
          overflow: "hidden",
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </div>
    );
  };
  const lane = (top: number, title: string, repairAt: number) => (
    <div style={{ position: "absolute", left: 0, right: 0, top, height: 300 }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 74,
          width: 170,
          fontFamily: FONT.display,
          fontWeight: 700,
          fontSize: 46,
          lineHeight: 1.1,
          color: c.text,
          textTransform: "uppercase",
        }}
      >
        {title}
      </div>
      {block(0, 2, 0, "ingest", "#5B6079")}
      {block(2, 3, 76, "clean", RED)}
      {block(2, 9, 152, now < 9 ? "train_model (still running)" : "train_model", "#5B6079")}
      {block(repairAt, repairAt + 1.1, 76, "clean", GREEN)}
      {block(repairAt + 1.1, repairAt + 2.2, 76, "report", GREEN)}
      <div
        style={{
          position: "absolute",
          left: x(repairAt + 2.2) + 10,
          top: 84,
          opacity: now >= repairAt + 2.2 ? 1 : 0,
        }}
      >
        {repairAt < 9 ? <Tag color={GREEN}>Report ready</Tag> : null}
      </div>
    </div>
  );
  return (
    <div style={{ position: "relative", height: 690 }}>
      {lane(20, "Before", 9)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 306, height: 3, background: c.card }} />
      {lane(360, "Now", 3.4)}
      <div
        style={{ position: "absolute", left: x(now), top: 0, height: 590, width: 4, background: "#FFFFFF", opacity: now < 11.4 ? 0.8 : 0 }}
      />
      <div style={{ position: "absolute", left: 0, top: 626, ...rise(p(172)) }}>
        <Label>Red is the failed attempt. Green is the repair.</Label>
      </div>
    </div>
  );
};

/** Restart with another partition count. The state moves, the checkpoint stays. */
const StateRepartition: React.FC = () => {
  const c = usePalette();
  const p = useProgress();
  const t = p(96, 40);
  const before = [46, 50, 48, 50, 42, 42, 48, 46];
  const after = [96, 98, 84, 94]; // The same state, two old partitions to each new one.
  const bars = t < 0.5 ? before : after;
  return (
    <>
      <Statement
        steps={[
          { at: 0, code: 'spark.conf.set("spark.sql.streaming.stateStore.partitions", "8")' },
          { at: 84, code: 'spark.conf.set("spark.sql.streaming.stateStore.partitions", "4")' },
        ]}
        lang="python"
      />
      <div style={{ display: "flex", alignItems: "flex-end", gap: 24, height: 400 }}>
        {bars.map((v, i) => (
          <div key={`${bars.length}-${i}`} style={{ flex: 1 }}>
            <div
              style={{
                height: v * 3.4 * (t < 0.5 ? p(6 + i * 4, 16) * (1 - t) : t),
                borderRadius: "12px 12px 0 0",
                background: t < 0.5 ? "#5B6079" : GREEN,
              }}
            />
            <div style={{ textAlign: "center", fontFamily: FONT.code, fontSize: 25, color: c.muted, marginTop: 10 }}>
              p{i}
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 24, alignItems: "center", ...rise(p(142)) }}>
        <Tag color={GREEN}>Checkpoint kept</Tag>
        <Label>The restarted query moves its state, then resumes.</Label>
      </div>
    </>
  );
};

/** Animated diagrams, by name. Used by slides with kind "visual". */
export const VISUALS: Record<string, React.FC> = {
  UndropTree,
  BinSplit,
  VariantEdits,
  MicroBatches,
  DryRunFiles,
  TokenScopes,
  DateShift,
  TriggerFan,
  RepairTimeline,
  StateRepartition,
};

