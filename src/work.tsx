import React, { useState as state, useRef as ref } from "react";
import { Output } from "./main";
import { strToU8, zipSync } from "fflate";
const escape = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
export function Office() {
  const paper = ref<HTMLDivElement>(null);
  return (
    <>
      <div className="tools">
        {[
          "Bold",
          "Italic",
          "Underline",
          "InsertUnorderedList",
          "Undo",
          "Redo",
        ].map((t) => (
          <button
            key={t}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              paper.current.focus();
              document.execCommand(t);
            }}
          >
            {t === "InsertUnorderedList" ? "Bullets" : t}
          </button>
        ))}
      </div>
      <div
        className="paper"
        role="textbox"
        aria-label="Document body"
        contentEditable
        ref={paper}
        onDrop={(e) => e.preventDefault()}
        onPaste={(e) => {
          e.preventDefault();
          document.execCommand(
            "insertText",
            false,
            e.clipboardData.getData("text/plain"),
          );
        }}
      />
      <small>
        DOCX export keeps bold, italic, underline and plain bullet points.
      </small>
      <Output
        make={async () => {
          function runs(n: Node, style = ""): string {
            if (n.nodeType === 3)
              return (n.textContent || "")
                .split("\n")
                .map(
                  (s) =>
                    "<w:r><w:rPr>" +
                    style +
                    '</w:rPr><w:t xml:space="preserve">' +
                    escape(s) +
                    "</w:t></w:r>",
                )
                .join("<w:r><w:br/></w:r>");
            const t = n.nodeName;
            if (t === "BR") return "<w:r><w:br/></w:r>";
            const extra =
              { B: "<w:b/>", I: "<w:i/>", U: '<w:u w:val="single"/>' }[t] || "";
            const content = Array.from(n.childNodes)
              .map((c) => runs(c, style + extra))
              .join("");
            return (
              (t === "LI" ? "<w:r><w:t>• </w:t></w:r>" : "") +
              content +
              (["DIV", "LI", "P"].includes(t) ? "<w:r><w:br/></w:r>" : "")
            );
          }
          const data = zipSync({
            "[Content_Types].xml": strToU8(
              '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
            ),
            "_rels/.rels": strToU8(
              '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
            ),
            "word/document.xml": strToU8(
              '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p>' +
                runs(paper.current) +
                "</w:p></w:body></w:document>",
            ),
          });
          return [
            new Blob([new Uint8Array(data)], {
              type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            }),
            "OpenDesk.docx",
          ];
        }}
      />
    </>
  );
}
const cols = "ABCDEFGH".split("");
export function Sheet() {
  const [cells, C] = state<Record<string, string>>({}),
    [active, A] = state(""),
    [count, N] = state(15);
  const cache = new Map<string, string>();
  function get(key: string, seen = new Set<string>()): string {
    const v = cells[key] || "";
    if (!v.startsWith("=")) return v;
    if (cache.has(key)) return cache.get(key);
    if (seen.has(key)) return "#CYCLE";
    const match = /^=SUM\(([A-H])(\d+):\1(\d+)\)$/i.exec(v);
    if (!match) return "#FORMULA";
    const [, c, a, b] = match;
    if (+a < 1 || +b > count || +b < +a) return "#RANGE";
    const path = new Set(seen).add(key);
    let total = 0;
    for (let i = +a; i <= +b; i++) {
      const n = get(c.toUpperCase() + i, path);
      if (n.startsWith("#")) return n;
      if (Number.isFinite(+n)) total += +n;
    }
    const result = String(+total.toFixed(10));
    cache.set(key, result);
    return result;
  }
  const rows = Array.from({ length: count }, (_, i) =>
    cols.map((c) => c + (i + 1)),
  );
  return (
    <>
      <p>
        Use a column total like =SUM(A1:A4). Click a cell to edit its formula.
      </p>
      <div style={{ overflow: "auto", maxHeight: 370 }}>
        <table>
          <thead>
            <tr>
              <th />
              {cols.map((c) => (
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
                      onFocus={() => A(k)}
                      onBlur={() => A("")}
                      value={active === k ? cells[k] || "" : get(k)}
                      onChange={(e) => C({ ...cells, [k]: e.target.value })}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button onClick={() => N(count + 10)}>Add rows</button> CSV exports values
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
                        (/^[\s]*[=+@-]/.test(v) && !Number.isFinite(+v)
                          ? "'"
                          : "") +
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
type Bill = { item: string; paid: string; cents: number };
export function Trip() {
  const [names, N] = state(""),
    [bills, B] = state<Bill[]>([]),
    [payer, P] = state(""),
    [item, I] = state(""),
    [price, V] = state("");
  const people = [
    ...new Set(
      names
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    ),
  ];
  const total = bills.reduce((s, b) => s + b.cents, 0);
  const money = (n: number) => "₹" + (Math.abs(n) / 100).toFixed(2);
  const balances = people.map((name, i) => {
    const paid = bills
      .filter((b) => b.paid === name)
      .reduce((s, b) => s + b.cents, 0);
    const net =
      paid -
      Math.floor(total / people.length) -
      (i < total % people.length ? 1 : 0);
    return (
      name +
      (net > 0 ? " receives " : net < 0 ? " owes " : " settled ") +
      money(net)
    );
  });
  return (
    <>
      <label>
        Travellers, separated by commas
        <input
          disabled={!!bills.length}
          value={names}
          placeholder="Asha, Dev, Ravi"
          onChange={(e) => {
            N(e.target.value);
            P("");
          }}
        />
      </label>
      <p>Split all costs equally in INR. Extra paise go to the first shares.</p>
      <form
        className="tools"
        onSubmit={(e) => {
          e.preventDefault();
          if (!item.trim() || !people.length || +price <= 0) return;
          B([
            ...bills,
            { item, paid: payer || people[0], cents: Math.round(+price * 100) },
          ]);
          V("");
          I("");
        }}
      >
        <input
          required
          placeholder="Expense"
          value={item}
          onChange={(e) => I(e.target.value)}
        />
        <input
          required
          type="number"
          step="0.01"
          min="0.01"
          max="999999999"
          placeholder="Amount"
          value={price}
          onChange={(e) => V(e.target.value)}
        />
        <select
          aria-label="Paid by"
          value={payer || people[0] || ""}
          onChange={(e) => P(e.target.value)}
        >
          {people.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
        <button disabled={people.length < 2}>Add expense</button>
      </form>
      <h3>Total {money(total)}</h3>
      {balances.map((b) => (
        <div key={b}>{b}</div>
      ))}
      <hr />
      {bills.map((b, i) => (
        <div key={i}>
          {b.item} · {b.paid} · {money(b.cents)}{" "}
          <button onClick={() => B(bills.filter((_, j) => i !== j))}>
            Remove
          </button>
        </div>
      ))}
      <Output
        make={async () => [
          new Blob(
            [
              [
                ...bills.map(
                  (b) => b.item + " | " + b.paid + " | " + money(b.cents),
                ),
                "Total " + money(total),
                ...balances,
              ].join("\n"),
            ],
            { type: "text/plain" },
          ),
          "Trip.txt",
        ]}
      />
    </>
  );
}
