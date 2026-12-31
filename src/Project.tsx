import React, { useState } from "react";
declare function modify(
  action: (s: IDBObjectStore) => IDBRequest,
): Promise<boolean>;
declare function launch(i: number): void;

type Props = {
  app: 1 | 2 | 4;
  project?: { name: string };
  capture: () => unknown;
};
const defaults = {
  1: "Untitled document",
  2: "Untitled workbook",
  4: "Untitled painting",
};

export function ProjectBar({ app, project, capture }: Props) {
  const [name, rename] = useState(project?.name || defaults[app]);
  const [status, setStatus] = useState(
    "Each save creates an editable version in this browser.",
  );
  const [busy, setBusy] = useState(false);
  async function save() {
    setBusy(true);
    try {
      const title = name.trim() || defaults[app];
      const saved = new Date().toISOString();
      const data = await capture();
      const blob = new Blob(
        [
          JSON.stringify({
            format: "OpenDesk",
            version: 1,
            app,
            name: title,
            saved,
            data,
          }),
        ],
        { type: "application/json" },
      );
      if (blob.size > 16 * 1024 * 1024)
        throw Error("Project exceeds 16 MB. Use the export controls below.");
      const ok = await modify((store) =>
        store.add({ blob, bin: false, name: title + ".odesk", saved, app }),
      );
      setStatus(
        ok
          ? "Saved a version at " + new Date(saved).toLocaleTimeString()
          : "Save failed. Check browser storage.",
      );
    } catch (e) {
      setStatus(String(e));
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="projectbar">
      <input
        aria-label="Project name"
        maxLength={80}
        value={name}
        onChange={(e) => rename(e.target.value)}
      />
      <button className="primary" disabled={busy} onClick={save}>
        Save project
      </button>
      <button onClick={() => launch(13)}>My files</button>
      <small aria-live="polite">{status}</small>
    </div>
  );
}
