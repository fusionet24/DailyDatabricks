import React from "react";
import { CAROUSEL_COLORS as C } from "../../lib/constants";
import { FONTS } from "../../lib/fonts";

// This lexer only styles the teaching examples. Preserve every space and
// character in the original text, including indentation in callback bodies.
const keywords = /^(?:from|import|as|class|def|return|yield|if|with|in|for|True|False|None|BEGIN|ATOMIC|END|UPDATE|SET|WHERE|INSERT|INTO|VALUES|SELECT|FROM|WINDOW|OVER|AS|PARTITION|BY|ORDER|ROWS|BETWEEN|AND|CURRENT|ROW|UNBOUNDED|PRECEDING)$/;
const tokens = /(#.*|--.*|"[^"]*"|'[^']*'|[a-zA-Z_]\w*(?=\()|\b\w+\b)/g;

function highlight(line: string) {
  return line.split(tokens).map((token, index, parts) => {
    if (!token) return null;
    const color = /^(#|--)/.test(token) ? C.codeComment
      : /^["'0-9]/.test(token) ? C.codeString
      : keywords.test(token) ? C.codeMethod
      : parts[index + 1]?.startsWith("(") ? "#9BC8FF" : C.paper;
    return <span key={index} style={{ color }}>{token}</span>;
  });
}

interface CodeProps {
  language: "Python" | "PySpark" | "SQL";
  code: string;
  focus?: number[];
}

export const CarouselCodeBlock: React.FC<CodeProps> = ({ code, language, focus = [] }) => {
  const lines = code.split("\n");
  const longest = Math.max(...lines.map(line => line.length));
  const fontSize = Math.min(Math.floor(1490 / longest), lines.length > 12 ? 26 : 30);
  return (
    <div style={{ background: C.textBlack, borderRadius: 22, color: C.textWhite, fontFamily: FONTS.code, paddingBottom: 28 }}>
      <div style={{
        display: "flex", gap: 16, alignItems: "center", padding: "24px 34px", marginBottom: 20,
        borderBottom: "2px solid #383D4D", fontSize: 24, lineHeight: 1.3,
      }}>
        <span style={{ color: C.codeMethod }}>{"</>"}</span>{language}
      </div>
      {lines.map((line, i) => {
        const active = focus.includes(i + 1);
        return (
          <div key={i} style={{
            display: "flex", gap: 30, fontSize, lineHeight: 1.53,
            background: active ? "#372830" : "transparent",
            borderLeft: `6px solid ${active ? "#FF5B5B" : "transparent"}`,
          }}>
            <span style={{ width: 62, textAlign: "right", color: active ? C.codeMethod : C.codeLineNum }}>{i + 1}</span>
            <span style={{ whiteSpace: "pre" }}>{highlight(line)}</span>
          </div>
        );
      })}
    </div>
  );
};
