// react-check: bundle Component.jsx THẬT trong repo + 1 file entry, mở được bằng file:// (không cần dev server).
// Dùng (từ thư mục tools/react-check, sau khi `npm install` 1 lần):
//   node build.mjs entries/pill-navbar.jsx            → out/pill-navbar/index.html
//   node build.mjs entries/pill-navbar.jsx --theme dark
// Trang sinh ra ghi mọi lỗi (window error + console.error) vào window.__errs để script test đọc.
import * as esbuild from "esbuild";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "..", "..");
const args = process.argv.slice(2);
const entry = args.find((a) => !a.startsWith("--"));
if (!entry) {
  console.error("Thiếu file entry. Ví dụ: node build.mjs entries/pill-navbar.jsx");
  process.exit(1);
}
const theme = args.includes("--theme") ? args[args.indexOf("--theme") + 1] : "light";
const name = path.basename(entry).replace(/\.jsx$/, "");
const outdir = path.join(here, "out", name);
fs.mkdirSync(outdir, { recursive: true });

await esbuild.build({
  entryPoints: [path.resolve(here, entry)],
  bundle: true,
  outdir,
  jsx: "automatic",
  loader: { ".jsx": "jsx" },
  nodePaths: [path.join(here, "node_modules")], // Component.jsx nằm ngoài thư mục này nhưng vẫn tìm được react
  alias: { "@repo": repo },                     // trong entry: import X from "@repo/components/..."
  define: { "process.env.NODE_ENV": '"development"' },
  logLevel: "warning",
});

const tokens = pathToFileURL(path.join(repo, "colors", "neutral-ink", "tokens.css")).href;
fs.writeFileSync(
  path.join(outdir, "index.html"),
  `<!doctype html><html lang="vi" data-theme="${theme}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="${tokens}"><link rel="stylesheet" href="${name}.css">
<style>body{margin:0;padding:24px 16px;background:var(--bg-subtle);color:var(--text);font-family:system-ui,sans-serif}</style></head>
<body><div id="root"></div>
<script>window.__errs=[];addEventListener('error',e=>__errs.push(String(e.message)));
const ce=console.error;console.error=(...a)=>{__errs.push(a.map(String).join(' '));ce(...a)}</script>
<script src="${name}.js"></script></body></html>`,
);
console.log("built", path.relative(repo, path.join(outdir, "index.html")));
