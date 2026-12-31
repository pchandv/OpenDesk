# Developing OpenDesk

Clone this repository and open its root in VS Code. The built studios are checked in for GitHub Pages. For development, use Node 22 or newer, run `npm ci`, then `npm run build` after editing src. Commit both source and studios output. The classic desktop shell loads the React apps on demand. Run `npm run dev` for a local Vite server or use the static server below.

1. From the integrated terminal, run `py -m http.server 8080 --bind 127.0.0.1` on Windows or `python3 -m http.server 8080 --bind 127.0.0.1` on macOS or Linux.
2. Press F5 to launch Chrome, or open http://localhost:8080/ directly.
3. Edit index.html and desktop.js, reload, and check the browser console. Use a dedicated browser profile for testing. The local file collection is tied to the browser origin.
4. Check Dock and Taskbar, open two apps, snap each to opposite sides, minimize and restore. Import a sample file, move it to the bin, restore and download it. Check narrow screens and keyboard navigation.
5. For offline testing use a fresh profile, wait for the service worker to activate, reload, then enable Offline in DevTools and reload again. Bump the cache version in sw.js when changing the app shell. The external Toolbox link needs a network connection.

GitHub Pages publishes main. Use a feature branch for changes and review the diff before merging.
