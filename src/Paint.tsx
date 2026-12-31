import React, {
  useState as state,
  useRef as ref,
  useEffect,
  useLayoutEffect,
} from "react";
import { Output } from "./main";
import { ProjectBar } from "./Project";

const tools = ["Brush", "Eraser", "Line", "Box", "Oval"];
function decode(png: unknown) {
  if (
    typeof png !== "string" ||
    png.length > 4_000_000 ||
    !png.startsWith("data:image/png;base64,iVBORw0KGgo")
  )
    throw Error("Invalid layer");
  const bytes = Uint8Array.from(atob(png.slice(22)), (s) => s.charCodeAt(0));
  const view = new DataView(bytes.buffer);
  if (
    view.getUint32(12) !== 0x49484452 ||
    view.getUint32(16) !== 960 ||
    view.getUint32(20) !== 540
  )
    throw Error("Unexpected canvas size");
  return createImageBitmap(new Blob([bytes], { type: "image/png" }));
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
export default function Paint({ project }: { project?: any }) {
  const data = project?.data;
  const [status, setStatus] = state(project ? "Loading layers…" : ""),
    [busy, setBusy] = state(false);
  const [visible, setVisible] = state(
    [0, 1].map((i) => data?.visible?.[i] !== false),
  );
  const [alpha, setAlpha] = state(
    [0, 1].map((i) => {
      const a = data?.alpha?.[i];
      return Number.isInteger(a) && a >= 0 && a <= 100 ? a : 100;
    }),
  );

  const [tool, T] = state<string>(
      tools.includes(data?.tool) ? data.tool : "Brush",
    ),
    [ink, I] = state<string>(
      typeof data?.ink === "string" && /^#[a-f0-9]{6}$/i.test(data.ink)
        ? data.ink
        : "#275ad9",
    ),
    [size, S] = state<number>(
      Number.isInteger(data?.size) && data.size >= 1 && data.size <= 60
        ? data.size
        : 6,
    ),
    [layer, L] = state(data?.layer === 0 ? 0 : 1);
  const hidden = !visible[layer] || !alpha[layer];
  const canvas = ref<HTMLCanvasElement>(null),
    layers = ref<HTMLCanvasElement[]>([]),
    undo = ref<any[]>([]),
    redo = ref<any[]>([]),
    drag = ref<any>(null);
  function render() {
    const c = canvas.current.getContext("2d");
    c.fillStyle = "white";
    c.fillRect(0, 0, 960, 540);
    layers.current.forEach((l, i) => {
      if (visible[i]) {
        c.globalAlpha = alpha[i] / 100;
        c.drawImage(l, 0, 0);
      }
    });
    c.globalAlpha = 1;
  }
  useEffect(() => {
    layers.current = [0, 1].map(() =>
      Object.assign(document.createElement("canvas"), {
        width: 960,
        height: 540,
      }),
    );
    let live = true;
    if (!project) render();
    else
      (async () => {
        try {
          for (const i of [0, 1]) {
            const img = await decode(data?.layers?.[i]);
            if (!live) {
              img.close();
              return;
            }
            ctx(i).drawImage(img, 0, 0);
            img.close();
          }
          setStatus("");
        } catch {
          if (live)
            setStatus(
              "Unable to restore painting. Reopen the original project or start a new painting.",
            );
        }
      })();
    return () => {
      live = false;
    };
  }, []);
  useLayoutEffect(() => {
    if (!status && layers.current.length) render();
  }, [alpha, visible, status]);
  async function placeImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || drag.current) return;
    if (
      !["image/png", "image/jpeg", "image/webp"].includes(file.type) ||
      file.size > 20 * 1024 * 1024
    ) {
      alert("Choose a PNG, JPEG or WebP up to 20 MB.");
      return;
    }
    setBusy(true);
    try {
      const img = await createImageBitmap(file);
      if (!canvas.current) {
        img.close();
        return;
      }
      const scale = Math.min(960 / img.width, 540 / img.height),
        w = img.width * scale,
        h = img.height * scale;
      record();
      ctx().globalCompositeOperation = "source-over";
      ctx().drawImage(img, (960 - w) / 2, (540 - h) / 2, w, h);
      img.close();
    } catch {
      alert("Unable to open that image.");
    } finally {
      setBusy(false);
    }
  }
  useLayoutEffect(() => {
    if (!busy && canvas.current) render();
  }, [busy]);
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
  if (status) return <p role="status">{status}</p>;
  return (
    <>
      <ProjectBar
        app={4}
        project={project}
        capture={() => ({
          layers: layers.current.map((l) => l.toDataURL("image/png")),
          alpha,
          visible,
          layer,
          tool,
          ink,
          size,
        })}
      />
      <div className="tools">
        {tools.map((t) => (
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
          if (drag.current || hidden || busy) return;
          record();
          const [a, b] = point(e);
          drag.current = { a, b, id: e.pointerId };
          e.currentTarget.setPointerCapture(e.pointerId);
          stroke(e);
        }}
        onPointerMove={stroke}
        onLostPointerCapture={() => (drag.current = null)}
      />
      <div className="tools">
        <select
          disabled={busy}
          aria-label="Active layer"
          value={layer}
          onChange={(e) => L(+e.target.value)}
        >
          <option value="1">Foreground</option>
          <option value="0">Background</option>
        </select>
        <label>
          <input
            type="checkbox"
            style={{ width: "auto" }}
            checked={visible[layer]}
            onChange={() =>
              setVisible(visible.map((v, i) => (i === layer ? !v : v)))
            }
          />{" "}
          Visible
        </label>
        <label>
          Opacity{" "}
          <input
            type="range"
            min="0"
            max="100"
            aria-label="Layer opacity"
            value={alpha[layer]}
            onChange={(e) =>
              setAlpha(alpha.map((a, i) => (i === layer ? +e.target.value : a)))
            }
          />{" "}
          {alpha[layer]}%
        </label>
        <label>
          Place image{" "}
          <input
            type="file"
            aria-label="Place image"
            accept="image/png,image/jpeg,image/webp"
            disabled={hidden || busy}
            onChange={placeImage}
          />
        </label>
      </div>
      {hidden && <p>Show this layer and increase its opacity to draw.</p>}
      <button disabled={busy} onClick={() => back(undo, redo)}>
        Undo
      </button>
      <button disabled={busy} onClick={() => back(redo, undo)}>
        Redo
      </button>
      <button
        disabled={busy || hidden}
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
