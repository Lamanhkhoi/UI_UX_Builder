---
name: setup-downloaded-react-template
description: Use when running a downloaded React/Vite template locally.
---

# Setting up a downloaded React/Vite template (Windows, Hermes terminal)

## Triage first
- Folder has package.json + vite.config.ts -> full project, just `npm install`.
- Folder has only a .tsx component + README (shadcn-style, imports `@/components/ui/<name>`) -> scaffold a Vite project next to it (`app/`): react, react-dom, the npm packages named in README (e.g. gsap), tailwindcss + @tailwindcss/vite, @vitejs/plugin-react, typescript, @types/*. Alias `@` -> `./src`; copy the component into src/components/ui/.

## Pitfalls
- Foreground terminal commands mentioning `vite` / dev servers get rejected ("long-lived server"): run install/build with background=true + notify, then read the log after `sleep`. Dev server: background=true, notify ["Local:"].
- Very long one-liners are hard-blocked ("oversized payload"): split into several small commands, or do analysis in execute_code Python.
- TypeScript 7 removed `baseUrl`: use only `"paths": {"@/*": ["./src/*"]}` in tsconfig. Add `src/vite-env.d.ts` (`/// <reference types="vite/client" />`) for css imports.
- Use `import.meta.dirname`, not `__dirname`, in vite.config.ts (Vite 8 warning).
- Favicon cache is per host:port. Templates have no icon, so Edge shows another project's icon on localhost:5173. Fix: inline SVG `<link rel="icon">` in index.html AND a unique port per project (`server: { port, strictPort: true }`). Ports used so far: 5173 Marginalia, 5174 Crimson, 5175 Stone Bridge, 5176 Bunkum; continue from 5177.

## Verify
`npm run typecheck`, `npm run build` (then delete dist/ and logs), start dev server, open in browser_exec and print document.title / body text. Report real results; tell Khoi the content is the author's sample data.

## Khoi's preferences
Vietnamese reply, short summary table of port + run command. Offer to replace sample content with his own info.
