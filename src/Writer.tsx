import React, { useRef, useState, useLayoutEffect } from "react";
import { Output } from "./main";
import { ProjectBar } from "./Project";
import { strToU8, zipSync } from "fflate";

const escape = (s: string) =>
  s
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const allowed = new Set([
  "DIV",
  "P",
  "SPAN",
  "H1",
  "H2",
  "B",
  "I",
  "U",
  "STRONG",
  "EM",
  "UL",
  "LI",
  "BR",
]);
const alignments = ["left", "center", "right", "justify"];
type Part = string | { tag: string; align: string; children: Part[] };
function serialize(n: Node): Part {
  if (n.nodeType === Node.TEXT_NODE) return n.textContent || "";
  const e = n as HTMLElement;
  const align = e.style?.textAlign || e.getAttribute?.("align") || "";
  return {
    tag: allowed.has(n.nodeName) ? n.nodeName : "SPAN",
    align: alignments.includes(align) ? align : "",
    children: Array.from(n.childNodes, serialize),
  };
}
// Projects store text and a limited set of formatting nodes. No HTML parsing.
function restore(tree: Part) {
  let budget = 100000;
  function build(part: Part, depth: number): Node {
    if (depth > 100 || --budget < 0) throw Error("Oversized project");
    if (typeof part === "string") return document.createTextNode(part);
    if (!part || !allowed.has(part.tag) || !Array.isArray(part.children))
      throw Error("Unsupported formatting");
    const el = document.createElement(part.tag);
    if (alignments.includes(part.align)) el.style.textAlign = part.align;
    for (const child of part.children) el.append(build(child, depth + 1));
    return el;
  }
  return build(tree, 0) as HTMLElement;
}
function paragraphs(root: Part) {
  let xml = "",
    runs = "",
    props = "";
  function flush(force = false) {
    if (force || runs)
      xml += "<w:p><w:pPr>" + props + "</w:pPr>" + runs + "</w:p>";
    runs = "";
  }
  function walk(part: Part, marks: string[]) {
    if (typeof part === "string") {
      runs += part
        .split("\n")
        .map(
          (s) =>
            "<w:r><w:rPr>" +
            [...new Set(marks)].join("") +
            '</w:rPr><w:t xml:space="preserve">' +
            escape(s) +
            "</w:t></w:r>",
        )
        .join("<w:r><w:br/></w:r>");
      return;
    }
    const { tag, children, align } = part;
    if (tag === "BR") {
      runs += "<w:r><w:br/></w:r>";
      return;
    }
    const block = ["DIV", "P", "LI", "H1", "H2", "UL"].includes(tag);
    const old = props;
    if (block) {
      flush();
      if (align)
        props =
          '<w:jc w:val="' + (align === "justify" ? "both" : align) + '"/>';
      if (tag === "LI") runs = '<w:r><w:t xml:space="preserve">• </w:t></w:r>';
    }
    const prev = xml.length;
    const extra = {
      B: "<w:b/>",
      STRONG: "<w:b/>",
      I: "<w:i/>",
      EM: "<w:i/>",
      U: '<w:u w:val="single"/>',
      H1: '<w:b/><w:sz w:val="40"/>',
      H2: '<w:b/><w:sz w:val="32"/>',
    }[tag];
    const next = extra ? [...marks, extra] : marks;
    for (const child of children) walk(child, next);
    if (block) {
      flush(xml.length === prev);
      props = old;
    }
  }
  walk(root, []);
  flush();
  return xml || "<w:p/>";
}
const commands = [
  ["Body", "formatBlock", "p"],
  ["Heading 1", "formatBlock", "h1"],
  ["Heading 2", "formatBlock", "h2"],
  ["Bold", "bold"],
  ["Italic", "italic"],
  ["Underline", "underline"],
  ["Bullets", "insertUnorderedList"],
  ["Left", "justifyLeft"],
  ["Centre", "justifyCenter"],
  ["Right", "justifyRight"],
  ["Justify", "justifyFull"],
  ["Undo", "undo"],
  ["Redo", "redo"],
];
export default function Writer({ project }: { project?: any }) {
  const paper = useRef<HTMLDivElement>(null);
  const [words, setWords] = useState(0),
    [error, setError] = useState(false);
  function update() {
    setWords(paper.current.innerText.match(/\S+/g)?.length || 0);
  }
  useLayoutEffect(() => {
    const el = paper.current;
    el.replaceChildren();
    el.style.textAlign = "";
    setError(false);
    if (project?.data) {
      try {
        const root = restore(project.data.tree);
        if (root.nodeName !== "DIV") throw Error();
        el.style.textAlign = root.style.textAlign;
        el.replaceChildren(...Array.from(root.childNodes));
      } catch {
        setError(true);
      }
    }
    update();
  }, [project]);
  return (
    <>
      <ProjectBar
        app={1}
        project={project}
        capture={() => ({ tree: serialize(paper.current) })}
      />
      {error && (
        <p role="alert">Unable to read this document. A blank page is open.</p>
      )}
      <div className="tools">
        {commands.map(([label, cmd, arg]) => (
          <button
            key={label}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              paper.current.focus();
              document.execCommand(cmd, false, arg);
              update();
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div
        className="paper"
        role="textbox"
        aria-label="Document body"
        aria-multiline
        contentEditable
        ref={paper}
        onInput={update}
        onDrop={(e) => e.preventDefault()}
        onPaste={(e) => {
          e.preventDefault();
          document.execCommand(
            "insertText",
            false,
            e.clipboardData.getData("text/plain"),
          );
          update();
        }}
      />
      <small>
        {words} {words === 1 ? "word" : "words"} · DOCX export
      </small>
      <Output
        make={async () => {
          const data = zipSync({
            "[Content_Types].xml": strToU8(
              '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
            ),
            "_rels/.rels": strToU8(
              '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
            ),
            "word/document.xml": strToU8(
              '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' +
                paragraphs(serialize(paper.current)) +
                "</w:body></w:document>",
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
