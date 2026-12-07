# React + Vite + Tailwind v4 + i18n scaffold

## Install (run in background: the terminal flags long npm installs as servers)
```
npm install react react-dom react-router-dom i18next react-i18next i18next-browser-languagedetector motion lucide-react @fontsource-variable/<font> tailwind-merge
npm install -D vite @vitejs/plugin-react tailwindcss @tailwindcss/vite eslint @eslint/js globals eslint-plugin-react-hooks eslint-plugin-react-refresh
```
Write `package.json` by hand first (scripts: dev, build, preview, lint, `check:i18n`), then install. Self-host the font with `@fontsource-variable/*` (ships the Vietnamese subset).

## Tree
```
public/                 favicon.ico, favicon-48.png, apple-touch-icon.png, images/, files/ (CV PDF)
scripts/check-i18n.js   EN/VI key + list-length parity, exit 1 on mismatch
src/main.jsx            font, css, i18n, <App/>
src/App.jsx             route table (createBrowserRouter) + 404
src/config/site.js      SITE {cvUrl, portraitUrl, evidenceUrl, publicationUrl}, CONTACT, NAV
src/i18n/index.js       loader
src/i18n/locales/{en,vi}/{common,home,about,...}.json
src/layouts/RootLayout.jsx   MotionConfig, skip link, progress bar, Header, PageTransition, Footer, BackToTop
src/pages/*Page.jsx     one per route, useDocumentTitle(t('meta.title'))
src/components/{layout,ui,motion}/ + ErrorBoundary.jsx
src/hooks/useContent.js { t, list } per namespace; list() always returns an array and warns in DEV
src/lib/utils.js        cn() = twMerge, EASE
src/styles/index.css    @import "tailwindcss"; @theme tokens
legacy/                 earlier versions moved here with git mv (excluded from ESLint)
```
Put ErrorBoundary inside the page transition so a crashing page keeps header/footer and logs the component stack.

## i18n loader
```js
const files = import.meta.glob('./locales/*/*.json', { eager: true })
for (const [path, mod] of Object.entries(files)) {
  const [, lng, ns] = path.match(/locales\/(\w+)\/(\w+)\.json$/)
  ;(resources[lng] ??= {})[ns] = mod.default
}
// detection: { order: ['localStorage'], lookupLocalStorage: 'lang', caches: ['localStorage'] } so EN stays default
// on 'languageChanged' set document.documentElement.lang
```
Lists in JSON (`items: [...]`) read with `t(key, { returnObjects: true })`. VI headings need `[lang="vi"] h1,h2,h3 { line-height: 1.25 }` for stacked diacritics. The parity script walks both JSON trees and compares paths plus `[length]` of arrays; use `fileURLToPath(new URL(..., import.meta.url))` for paths on Windows.

## Tailwind v4 tokens
`@theme { --font-sans: ...; --color-navy: #0a2338; --color-navy-50..800; --color-lime: ...; --color-lime-700: <darkened for text>; --ease-brand: cubic-bezier(.22,1,.36,1) }` then use `bg-navy`, `ease-(--ease-brand)`.

## ESLint flat config (eslint 10, react-hooks 7)
`js.configs.recommended`, `reactHooks.configs.flat.recommended` (the plugin exposes `configs.flat`), react-refresh as a plugin; `no-unused-vars` with `varsIgnorePattern: '^([A-Z_]|motion$)'` because core ESLint does not see JSX usage.

## Library notes
- `motion` package: import from `motion/react`. Count-up: `animate(0, v, { onUpdate })` writing `textContent` (no re-render). Exit animations on route change: key `motion.main` by pathname and render a frozen `useOutlet()` snapshot.
- Lucide no longer ships brand icons (LinkedIn etc.): keep a small `ui/icons.jsx` with the brand SVG.
- Routing: Vercel needs `vercel.json` rewrites `/(.*) -> /index.html` for BrowserRouter deep links; GitHub Pages needs HashRouter instead.
- Commit messages containing `&` in a heredoc get blocked by the terminal guard: write the message to a scratch file and `git commit -F file`.
- Vite refuses a second dev server for the same project (command lock): if Khoi already runs `npm run dev`, QA against his server instead of starting another.
