import React, { useState as state, useRef as ref, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { Office, Sheet, Trip } from "./work";
declare function modify(
  action: (s: IDBObjectStore) => IDBRequest,
): Promise<boolean>;
declare function download(blob: Blob, name: string): void;
export function Output({ make }: { make: () => Promise<[Blob, string]> }) {
  const [msg, M] = state(""),
    [busy, B] = state(false);
  async function write(local: boolean) {
    B(true);
    M("Preparing…");
    try {
      const [blob, name] = await make();
      if (!blob?.size) throw Error("Empty file");
      if (local) {
        if (!(await modify((s) => s.add({ blob, name, bin: false }))))
          throw Error("Could not save");
        M("Saved in File Explorer");
      } else {
        download(blob, name);
        M(name + " ready");
      }
    } catch (e) {
      M(String(e));
    } finally {
      B(false);
    }
  }
  return (
    <footer>
      <small role="status">{msg}</small>
      <button disabled={busy} onClick={() => write(true)}>
        Save copy
      </button>
      <button className="primary" disabled={busy} onClick={() => write(false)}>
        Download
      </button>
    </footer>
  );
}
function blob(c: HTMLCanvasElement, type = "image/png", quality = 1) {
  return new Promise<Blob>((resolve, reject) =>
    c.toBlob(
      (b) => (b ? resolve(b) : reject(Error("Export failed"))),
      type,
      quality,
    ),
  );
}
function Paint() {
  const [tool, T] = state("Brush"),
    [ink, I] = state("#275ad9"),
    [size, S] = state(6),
    [layer, L] = state(1);
  const canvas = ref<HTMLCanvasElement>(null),
    layers = ref<HTMLCanvasElement[]>([]),
    undo = ref<any[]>([]),
    redo = ref<any[]>([]),
    drag = ref<any>(null);
  function render() {
    const c = canvas.current.getContext("2d");
    c.fillStyle = "white";
    c.fillRect(0, 0, 960, 540);
    layers.current.forEach((l) => c.drawImage(l, 0, 0));
  }
  useEffect(() => {
    layers.current = [0, 1].map(() =>
      Object.assign(document.createElement("canvas"), {
        width: 960,
        height: 540,
      }),
    );
    render();
  }, []);
  function ctx(i = layer) {
    return layers.current[i].getContext("2d");
  }
  function snapshot(i = layer) {
    return { i, data: ctx(i).getImageData(0, 0, 960, 540) };
  }
  function record() {
    undo.current.push(snapshot());
    if (undo.current.length > 20) undo.current.shift();
    redo.current = [];
  }
  function back(from, to) {
    const v = from.current.pop();
    if (v) {
      to.current.push(snapshot(v.i));
      ctx(v.i).putImageData(v.data, 0, 0);
      render();
    }
  }
  function point(e) {
    const r = canvas.current.getBoundingClientRect();
    return [
      ((e.clientX - r.left) * 960) / r.width,
      ((e.clientY - r.top) * 540) / r.height,
    ];
  }
  function stroke(e) {
    if (drag.current?.id !== e.pointerId) return;
    const [x, y] = point(e),
      { a, b } = drag.current,
      c = ctx(),
      free = tool === "Brush" || tool === "Eraser";
    if (!free) c.putImageData(undo.current.at(-1).data, 0, 0);
    c.globalCompositeOperation =
      tool === "Eraser" ? "destination-out" : "source-over";
    c.strokeStyle = ink;
    c.lineCap = "round";
    c.lineWidth = size;
    c.beginPath();
    if (tool === "Box") c.rect(a, b, x - a, y - b);
    else if (tool === "Oval")
      c.ellipse(
        (a + x) / 2,
        (b + y) / 2,
        Math.abs(x - a) / 2,
        Math.abs(y - b) / 2,
        0,
        0,
        Math.PI * 2,
      );
    else {
      c.moveTo(a, b);
      c.lineTo(x + 0.001, y);
      if (free) drag.current = { a: x, b: y, id: e.pointerId };
    }
    c.stroke();
    render();
  }
  return (
    <>
      <div className="tools">
        {["Brush", "Eraser", "Line", "Box", "Oval"].map((t) => (
          <button key={t} aria-pressed={tool === t} onClick={() => T(t)}>
            {t}
          </button>
        ))}
        <input
          aria-label="Ink"
          type="color"
          value={ink}
          onChange={(e) => I(e.target.value)}
        />
        <input
          aria-label="Width"
          type="range"
          min="1"
          max="60"
          value={size}
          onChange={(e) => S(+e.target.value)}
        />
        {size}px
      </div>
      <canvas
        width="960"
        height="540"
        ref={canvas}
        style={{ touchAction: "none", cursor: "crosshair" }}
        onPointerDown={(e) => {
          if (drag.current) return;
          record();
          const [a, b] = point(e);
          drag.current = { a, b, id: e.pointerId };
          e.currentTarget.setPointerCapture(e.pointerId);
          stroke(e);
        }}
        onPointerMove={stroke}
        onLostPointerCapture={() => (drag.current = null)}
      />
      <select
        aria-label="Active layer"
        value={layer}
        onChange={(e) => L(+e.target.value)}
      >
        <option value="1">Foreground</option>
        <option value="0">Background</option>
      </select>
      <button onClick={() => back(undo, redo)}>Undo</button>
      <button onClick={() => back(redo, undo)}>Redo</button>
      <button
        onClick={() => {
          record();
          ctx().clearRect(0, 0, 960, 540);
          render();
        }}
      >
        Clear layer
      </button>
      <Output make={async () => [await blob(canvas.current), "Painting.png"]} />
    </>
  );
}
function ImageStudio() {
  const [img, A] = state<ImageBitmap>(),
    [width, W] = state(800),
    [quality, Q] = state(80),
    [crop, C] = state(0),
    [msg, M] = state(""),
    canvas = ref<HTMLCanvasElement>(null);
  useEffect(() => () => img?.close(), [img]);
  useEffect(() => {
    if (!img) return;
    const c = canvas.current,
      w = Math.min(4096, Math.max(1, width)),
      h = Math.max(1, Math.round((w * img.height) / img.width)),
      z = crop / 100;
    if (h > 4096) {
      c.width = 0;
      M("Reduce width to keep height under 4096 px");
      return;
    }
    c.width = w;
    c.height = h;
    const g = c.getContext("2d");
    g.fillStyle = "white";
    g.fillRect(0, 0, w, h);
    g.drawImage(
      img,
      img.width * z,
      img.height * z,
      img.width * (1 - 2 * z),
      img.height * (1 - 2 * z),
      0,
      0,
      w,
      h,
    );
    let live = true;
    blob(c, "image/jpeg", quality / 100).then((b) => {
      if (live)
        M(w + " × " + h + " · " + Math.ceil(b.size / 1024) + " KB JPEG");
    });
    return () => {
      live = false;
    };
  }, [img, width, quality, crop]);
  return (
    <>
      <input
        type="file"
        aria-label="Choose image"
        accept="image/png,image/jpeg,image/webp"
        onChange={async (e) => {
          const f = e.target.files[0];
          if (f)
            try {
              const pic = await createImageBitmap(f);
              A(pic);
              W(Math.min(2048, pic.width));
              C(0);
            } catch {
              M("Cannot decode image");
              A(undefined);
            }
        }}
      />
      {img && (
        <>
          <div className="tools">
            <label>
              Width{" "}
              <input
                type="number"
                min="1"
                max="4096"
                value={width}
                onChange={(e) => W(+e.target.value)}
              />
            </label>
            <label>
              Centre crop {crop}%{" "}
              <input
                type="range"
                max="45"
                value={crop}
                onChange={(e) => C(+e.target.value)}
              />
            </label>
            <label>
              Quality {quality}%{" "}
              <input
                type="range"
                min="5"
                max="100"
                value={quality}
                onChange={(e) => Q(+e.target.value)}
              />
            </label>
          </div>
          <canvas ref={canvas} />
        </>
      )}
      <p>{msg}</p>
      {img && (
        <Output
          make={async () => [
            await blob(canvas.current, "image/jpeg", quality / 100),
            "Image.jpg",
          ]}
        />
      )}
    </>
  );
}
function PDF() {
  const [list, F] = state<File[]>([]),
    [label, L] = state(""),
    [range, R] = state("");
  return (
    <>
      <p>
        Combine PDFs in the order shown. Select pages across the combined
        document.
      </p>
      <input
        type="file"
        aria-label="Add PDFs"
        accept="application/pdf"
        multiple
        onChange={(e) => {
          F([...list, ...Array.from(e.target.files)]);
          e.target.value = "";
        }}
      />
      {list.map((f, i) => (
        <div key={i}>
          {i + 1}. {f.name}{" "}
          <button onClick={() => F(list.filter((_, j) => i !== j))}>
            Remove
          </button>
        </div>
      ))}
      <label>
        Pages
        <input
          placeholder="All pages or 1,3-5,2"
          value={range}
          onChange={(e) => R(e.target.value)}
        />
      </label>
      <label>
        Footer annotation
        <input
          placeholder="Optional text on every page"
          value={label}
          onChange={(e) => L(e.target.value)}
        />
      </label>
      <Output
        make={async () => {
          if (!list.length) throw Error("Add a PDF first");
          const { PDFDocument } = await import("pdf-lib"),
            merged = await PDFDocument.create(),
            out = await PDFDocument.create();
          for (const f of list) {
            const src = await PDFDocument.load(await f.arrayBuffer());
            for (const page of await merged.copyPages(
              src,
              src.getPageIndices(),
            ))
              merged.addPage(page);
          }
          const pages = range.trim()
            ? range.split(",").flatMap((p) => {
                if (!/^\d+(-\d+)?$/.test(p.trim()))
                  throw Error("Invalid range");
                const [a, b = a] = p.split("-").map(Number);
                if (a < 1 || b < a || b > merged.getPageCount())
                  throw Error("Page out of range");
                return Array.from({ length: b - a + 1 }, (_, i) => i + a - 1);
              })
            : merged.getPageIndices();
          for (const p of await out.copyPages(merged, pages)) {
            out.addPage(p);
            if (label) p.drawText(label, { x: 16, y: 14, size: 10 });
          }
          return [
            new Blob([new Uint8Array(await out.save())], {
              type: "application/pdf",
            }),
            "Document.pdf",
          ];
        }}
      />
    </>
  );
}
export function mount(el: HTMLElement, id: number) {
  const App = [null, Office, Sheet, PDF, Paint, ImageStudio, Trip][id];
  const root = createRoot(el);
  root.render(<App />);
  return () => root.unmount();
}
