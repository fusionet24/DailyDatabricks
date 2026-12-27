import React from "react";
import type { Lang } from "./types";
import type { Palette } from "./theme";

const SQL =
  "ADD ALL ALTER AND AS ASC AVG BEGIN ATOMIC BETWEEN BIN BY CASCADE CASE CAST CATALOG CATALOGS CLUSTER COLUMN COMMENT CREATE CROSS DATABASE DEFAULT DELETE DESC DESCRIBE DISTINCT DROP DROPPED DRY ELSE END EXISTS EXTENDED EXTERNAL FALSE FLOW FOR FROM FULL FUNCTION GRANT GROUP HAVING HISTORY ID IF ILIKE IN INNER INSERT INTERVAL INTO IS JOIN LEFT LIKE LIMIT LIVE MATCHED MATERIALIZED MERGE MINUTE HOUR DAY DAYS MONTH NOT NULL ON OPTIMIZE OR ORDER OVER PARTITION PARTITIONED PRIMARY REFRESH REPLACE REVOKE RIGHT ROW ROWS RUN SCHEMA SCHEMAS SECOND SELECT SET SHOW STREAM STREAMING TABLE TABLES TBLPROPERTIES THEN TIMESTAMP TO TRUE UNDROP UNION UNIQUE UNREGISTER REGISTER UPDATE USE USING VALUES VARIANT VIEW VOLUME VOLUMES WHEN WHERE WIDTH WINDOW WITH ALIGN DISTRIBUTE UNIFORM ANALYZE ANY ARRAY BIGINT BOOLEAN COLUMNS COMPUTE DATE DECIMAL DOUBLE ENABLE EXCEPT GOVERNED ICEBERG INT MASK MATCH MESSAGE_TEXT METRICS OPTIMIZATION POLICY QUALIFY RANGE RESTRICT RETURN RETURNS RLIKE SEARCH SIGNAL SQLSTATE STORAGE STRING TAG".split(
    " ",
  );
const PY =
  "and as assert async await break class continue def del elif else except False finally for from global if import in is lambda None not or pass raise return True try while with yield".split(
    " ",
  );
const SH = "curl databricks export pip uv git echo sudo cd ug".split(" ");

const KEYWORDS: Record<Lang, Set<string>> = {
  sql: new Set(SQL),
  python: new Set(PY),
  bash: new Set(SH),
  yaml: new Set(["true", "false", "null"]),
  json: new Set(["true", "false", "null"]),
  text: new Set(),
};

const TOKEN =
  /(\{\{.*?\}\}|'''[^]*?'''|"""[^]*?"""|'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")|(--.*$|#.*$|\/\/.*$)|(\d+(?:\.\d+)?\w*)|([A-Za-z_]\w*)|(\s+)|([^])/g;

export const highlightLine = (
  line: string,
  lang: Lang,
  p: Palette,
): React.ReactNode => {
  if (lang === "text") return line || " ";
  const out: React.ReactNode[] = [];
  const isComment = (t: string) =>
    lang === "sql"
      ? t.startsWith("--")
      : lang === "json"
        ? t.startsWith("//")
        : t.startsWith("#");
  const yamlKey = lang === "yaml" ? /^(\s*(?:- )?)([\w.-]+)(?=:)/.exec(line) : null;
  let rest = line;
  if (yamlKey) {
    out.push(yamlKey[1]);
    out.push(
      <span key="k" style={{ color: p.fn }}>
        {yamlKey[2]}
      </span>,
    );
    rest = line.slice(yamlKey[0].length);
  }
  TOKEN.lastIndex = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = TOKEN.exec(rest))) {
    const [t, str, com, num, word] = m;
    const key = i++;
    if (com !== undefined && !isComment(com)) {
      // A "#" or "--" that isn't a comment in this language: emit one character.
      out.push(t[0]);
      TOKEN.lastIndex = m.index + 1;
      continue;
    }
    let style: React.CSSProperties | undefined;
    if (str !== undefined) style = { color: p.string };
    else if (com !== undefined) style = { color: p.comment };
    else if (num !== undefined) style = { color: p.number };
    else if (word !== undefined) {
      const next = rest[m.index + t.length];
      // In bash, "databricks" is a command but not in "databricks-genie" or a URL.
      const inPath = lang === "bash" && /[-./]/.test(`${rest[m.index - 1] ?? ""}${next ?? ""}`);
      if (KEYWORDS[lang].has(word) && !inPath) style = { color: p.keyword, fontWeight: 600 };
      else if (next === "(" && (lang === "sql" || lang === "python"))
        style = { color: p.fn };
    }
    out.push(
      style ? (
        <span key={key} style={style}>
          {t}
        </span>
      ) : (
        t
      ),
    );
  }
  return out.length ? out : " ";
};
