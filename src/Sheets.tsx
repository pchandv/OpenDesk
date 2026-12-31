import React, { useState } from "react";
import { Output } from "./main";
import { ProjectBar } from "./Project";

type Cells = Record<string, string>;
const cols = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const limit = 200;
const maxLength = 4096;
const numeric = (s: string) =>
  /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(s.trim()) &&
  Number.isFinite(+s);

function initial(data: any) {
  const cells: Cells = {};
  const count = Number.isInteger(data?.count)
    ? Math.max(15, Math.min(limit, data.count))
    : 15;
  const width = Number.isInteger(data?.width)
    ? Math.max(8, Math.min(cols.length, data.width))
    : 8;
  for (let i = 1; i <= count; i++)
    for (const col of cols.slice(0, width)) {
      const k = col + i,
        v = data?.cells?.[k];
      if (typeof v === "string" && v.length <= maxLength && v) cells[k] = v;
    }
  return { count, width, cells };
}

// Keep quoted delimiters, line breaks and escaped quotes intact.
function parseCSV(source: string) {
  const text = source.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const cells: Cells = {};
  let row = 1,
    col = 0,
    width = 0,
    field = "",
    quoted = false,
    closed = false;
  for (let i = 0; i <= text.length; i++) {
    const c = text[i];
    if (field.length > maxLength)
      throw Error("A field exceeds 4,096 characters.");
    if (quoted) {
      if (c === undefined) throw Error("Unclosed quoted field.");
      if (c !== '"') field += c;
      else if (text[i + 1] === '"') {
        field += '"';
        i++;
      } else {
        quoted = false;
        closed = true;
      }
    } else if (c === undefined || c === "," || c === "\n") {
      if (c === undefined && i > 0 && text[i - 1] === "\n") break;
      if (col >= cols.length || row > limit)
        throw Error("CSV exceeds 200 rows or 26 columns.");
      if (field) cells[cols[col] + row] = field;
      width = Math.max(width, ++col);
      if (c === "\n") {
        row++;
        col = 0;
      }
      field = "";
      closed = false;
    } else if (c === '"' && !field && !closed) quoted = true;
    else if (closed || c === '"')
      throw Error("Unexpected character in row " + row + ".");
    else field += c;
  }
  if (!Object.keys(cells).length) throw Error("CSV contains no values.");
  return {
    cells,
    count: Math.max(15, row - (text.endsWith("\n") ? 1 : 0)),
    width: Math.max(8, width),
  };
}

function evaluator(cells: Cells, count: number, width: number) {
  const cache = new Map<string, string>(),
    visiting = new Set<string>();
  let budget = 1000000;
  function get(key: string): string {
    const v = cells[key] || "";
    if (!v.startsWith("=")) return v;
    if (cache.has(key)) return cache.get(key);
    if (visiting.has(key)) return "#CYCLE";
    if (visiting.size >= 128) return "#DEPTH";
    const m =
      /^=(SUM|AVERAGE|COUNT|MIN|MAX)\(\s*([A-Z])(\d+)\s*:\s*([A-Z])(\d+)\s*\)$/i.exec(
        v.trim().toUpperCase(),
      );
    if (!m) return "#FORMULA";
    const [, fn, left, start, right, end] = m;
    if (
      +start < 1 ||
      +end > count ||
      +end < +start ||
      left > right ||
      cols.indexOf(right) >= width
    )
      return "#RANGE";
    visiting.add(key);
    function finish(value: string) {
      visiting.delete(key);
      cache.set(key, value);
      return value;
    }
    let sum = 0,
      n = 0,
      min = Infinity,
      max = -Infinity;
    for (let i = +start; i <= +end; i++)
      for (let j = cols.indexOf(left); j <= cols.indexOf(right); j++) {
        if (--budget < 0) return finish("#LIMIT");
        const child = cols[j] + i,
          val = get(child);
        if (cells[child]?.startsWith("=") && val.startsWith("#"))
          return finish(val);
        if (!numeric(val)) continue;
        n++;
        sum += +val;
        min = Math.min(min, +val);
        max = Math.max(max, +val);
      }
    if (fn === "AVERAGE" && !n) return finish("#DIV/0!");
    const answer = {
      SUM: sum,
      COUNT: n,
      AVERAGE: sum / n,
      MIN: n ? min : 0,
      MAX: n ? max : 0,
    }[fn];
    return finish(
      Number.isFinite(answer) ? String(+answer.toPrecision(14)) : "#NUM!",
    );
  }
  return get;
}

export default function Sheets({ project }: { project?: any }) {
  const [{ cells, count, width }, setSheet] = useState(() =>
    initial(project?.data),
  );
  const [active, A] = useState(""),
    [message, M] = useState("");
  const get = evaluator(cells, count, width);
  const columns = cols.slice(0, width).split("");
  const rows = Array.from({ length: count }, (_, i) =>
    columns.map((c) => c + (i + 1)),
  );
  return (
    <>
      <ProjectBar
        app={2}
        project={project}
        capture={() => ({ cells, count, width })}
      />
      <div className="tools">
        <label>
          Import CSV{" "}
          <input
            type="file"
            accept=".csv,text/csv"
            aria-label="Import CSV"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (!file) return;
              try {
                if (file.size > 2000000)
                  throw Error("Choose a CSV up to 2 MB.");
                const parsed = parseCSV(await file.text());
                if (
                  Object.values(cells).some(Boolean) &&
                  !confirm(
                    "Replace this sheet with the imported CSV? Unsaved changes will be lost.",
                  )
                )
                  return;
                setSheet(parsed);
                M("Imported " + file.name);
              } catch (err) {
                M(String(err));
              }
            }}
          />
        </label>
        <button
          disabled={count >= limit}
          onClick={() =>
            setSheet({ cells, width, count: Math.min(limit, count + 10) })
          }
        >
          Add rows
        </button>
        <button
          disabled={width >= cols.length}
          onClick={() => setSheet({ cells, count, width: width + 1 })}
        >
          Add column
        </button>
      </div>
      <small role="status">{message}</small>
      <p style={{ margin: "6px 0" }}>
        Try =SUM(A1:B4), AVERAGE, MIN, MAX or COUNT. CSV exports values.
      </p>
      <div style={{ minHeight: 24 }}>
        {active ? (
          <strong style={{ fontSize: 14, letterSpacing: 0 }}>
            {active} · {get(active).slice(0, 60) || "Empty"}
          </strong>
        ) : (
          "Click to edit. Enter moves down."
        )}
      </div>
      <div style={{ overflow: "auto", maxHeight: 370 }}>
        <table>
          <thead
            style={{
              position: "sticky",
              top: 0,
              background: "#264367",
              color: "white",
            }}
          >
            <tr>
              <th />
              {columns.map((c) => (
                <th key={c}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <th>{i + 1}</th>
                {r.map((k) => (
                  <td key={k}>
                    <input
                      aria-label={k}
                      maxLength={maxLength}
                      title={cells[k] || k}
                      onFocus={() => A(k)}
                      onBlur={() => A("")}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          const next = i + (e.shiftKey ? -1 : 1);
                          const node = e.currentTarget
                            .closest("table")
                            .querySelector<HTMLInputElement>(
                              'input[aria-label="' + k[0] + (next + 1) + '"]',
                            );
                          if (node) node.focus();
                          else e.currentTarget.blur();
                        }
                      }}
                      value={active === k ? cells[k] || "" : get(k)}
                      onChange={(e) =>
                        setSheet({
                          width,
                          count,
                          cells: { ...cells, [k]: e.target.value },
                        })
                      }
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Output
        make={async () => [
          new Blob(
            [
              rows
                .map((r) =>
                  r
                    .map((k) => {
                      const v = get(k);
                      return (
                        '"' +
                        (/^\s*[=+@-]/.test(v) && !numeric(v) ? "'" : "") +
                        v.replaceAll('"', '""') +
                        '"'
                      );
                    })
                    .join(","),
                )
                .join("\r\n"),
            ],
            { type: "text/csv" },
          ),
          "Sheet.csv",
        ]}
      />
    </>
  );
}
