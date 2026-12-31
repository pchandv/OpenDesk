# Developing OpenDesk

Clone this repository and open its root in VS Code. The built studios are checked in for GitHub Pages. For development, use Node 22 or newer, run `npm ci`, then `npm run build` after editing src. Commit both source and studios output. The classic desktop shell loads the React apps on demand. Run `npm run dev` for a local Vite server or use the static server below.

1. From the integrated terminal, run `py -m http.server 8080 --bind 127.0.0.1` on Windows or `python3 -m http.server 8080 --bind 127.0.0.1` on macOS or Linux.
2. Press F5 to launch Chrome, or open http://localhost:8080/ directly.
3. Edit index.html and desktop.js, reload, and check the browser console. Use a dedicated browser profile for testing. The local file collection is tied to the browser origin.
4. Check Dock and Taskbar, open two apps, snap each to opposite sides, minimize and restore. Import a sample file, move it to the bin, restore and download it. Check narrow screens and keyboard navigation.
5. For offline testing use a fresh profile, wait for the service worker to activate, reload, then enable Offline in DevTools and reload again. Bump the cache version in sw.js when changing the app shell. The external Toolbox link needs a network connection.

GitHub Pages publishes main. Use a feature branch for changes and review the diff before merging.

## Editable projects

Use **Save project** in Writer, Sheets or Paint Studio. Each save creates a new .odesk snapshot. Open it from **My files**. Download a project from File Explorer to keep an editable backup, then use Import files to bring it back. Project files are versioned JSON up to 16 MB. They store document structure, sheet cells including formulas, or two PNG layers with visibility and opacity. Undo history is session-only. Standard exports remain separate.

## Project regression checks

From the repository root, run `python -m http.server 8181 --bind 127.0.0.1`. In a second terminal, install Python Playwright with `python -m pip install playwright`, run `python -m playwright install chromium`, and run `python tests/projects.py`. Optionally set CHROMIUM_PATH to an existing Chromium executable. The test uses a temporary browser profile and checks all three studios, including offline reopening and importing a downloaded backup.

When releasing a changed studio bundle, update its version query in desktop.js and sw.js, update the desktop script query in index.html and sw.js, and bump the worker cache name together.
