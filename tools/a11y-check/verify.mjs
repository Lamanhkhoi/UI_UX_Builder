// verify.mjs — chạy TẤT CẢ demo.html trong repo (không cần dev server, dùng file://).
// Kiểm 3 thứ cho mỗi file:
//   1. lỗi runtime / console.error
//   2. tràn ngang ở 375 / 768 / 1280 (scrollWidth > clientWidth)
//   3. axe-core: chỉ tính violation impact serious/critical
//
// Dùng: node verify.mjs            (từ tools/a11y-check)
//       node verify.mjs --only tabs
//       node verify.mjs --full     (in cả violation minor/moderate)
//
// Dùng puppeteer-core + Chrome/Edge có sẵn trên máy → không tải Chromium 300 MB.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const AXE = require.resolve("axe-core/axe.min.js");
const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "..", "..");
const args = process.argv.slice(2);
const only = args.includes("--only") ? args[args.indexOf("--only") + 1] : null;
const full = args.includes("--full");

const WIDTHS = [375, 768, 1280];

function findChrome() {
  const candidates = [
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ];
  const hit = candidates.find((p) => fs.existsSync(p));
  if (!hit) throw new Error("Không tìm thấy Chrome/Edge. Cài Chrome hoặc sửa findChrome().");
  return hit;
}

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git" || entry.name === "out") continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      // bỏ code clone (gitignored, không phải code của mình)
      if (path.relative(repo, p).startsWith("learn" + path.sep + "sources")) continue;
      walk(p, out);
    } else if (entry.name === "demo.html" || entry.name === "gallery.html" || entry.name === "index.html") {
      if (entry.name === "index.html" && p.includes("react-check")) continue; // do react-check tự quản
      out.push(p);
    }
  }
  return out;
}

const files = walk(repo)
  .filter((f) => !only || path.relative(repo, f).includes(only))
  .sort();

const browser = await puppeteer.launch({
  executablePath: findChrome(),
  headless: "new",
  args: ["--allow-file-access-from-files", "--no-sandbox", "--disable-dev-shm-usage"],
});

const results = [];
for (const file of files) {
  const rel = path.relative(repo, file).replaceAll("\\", "/");
  const page = await browser.newPage();
  const consoleErrors = [];
  page.on("console", (m) => {
    if (m.type() === "error") consoleErrors.push(m.text().slice(0, 160));
  });
  page.on("pageerror", (e) => consoleErrors.push(String(e).slice(0, 160)));

  await page.setViewport({ width: 1280, height: 900, deviceScaleFactor: 1 });
  await page.goto("file:///" + file.replaceAll("\\", "/"), { waitUntil: "load" });
  await new Promise((r) => setTimeout(r, 350));

  // tràn ngang ở 3 mốc
  const overflow = {};
  for (const w of WIDTHS) {
    await page.setViewport({ width: w, height: 900, deviceScaleFactor: 1 });
    await new Promise((r) => setTimeout(r, 220));
    overflow[w] = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      cw: document.documentElement.clientWidth,
    }));
  }

  // axe
  await page.setViewport({ width: 1280, height: 900, deviceScaleFactor: 1 });
  await page.addScriptTag({ path: AXE });
  const axe = await page.evaluate(async (wantAll) => {
    const r = await window.axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
    });
    const keep = (impact) => (wantAll ? true : impact === "serious" || impact === "critical");
    return r.violations
      .filter((v) => keep(v.impact))
      .map((v) => ({
        id: v.id,
        impact: v.impact,
        n: v.nodes.length,
        help: v.help.slice(0, 90),
        target: v.nodes[0]?.target?.join(" ")?.slice(0, 80),
      }));
  }, full);

  const bad = Object.entries(overflow).filter(([, v]) => v.sw > v.cw);
  results.push({ rel, consoleErrors, bad, axe });
  await page.close();
}

await browser.close();

// ---- báo cáo
let failed = 0;
console.log("\n" + "=".repeat(78));
for (const r of results) {
  const problems = r.consoleErrors.length + r.bad.length + r.axe.length;
  if (problems) failed++;
  const mark = problems ? "FAIL" : " ok ";
  console.log(`${mark}  ${r.rel}`);
  for (const e of r.consoleErrors) console.log(`        console: ${e}`);
  for (const [w, v] of r.bad) console.log(`        tràn ngang @${w}px: scrollWidth ${v.sw} > clientWidth ${v.cw}`);
  for (const v of r.axe) console.log(`        axe[${v.impact}] ${v.id} ×${v.n} — ${v.help}\n              → ${v.target}`);
}
console.log("=".repeat(78));
console.log(`${results.length - failed}/${results.length} file sạch · ${failed} file có vấn đề`);
process.exit(failed ? 1 : 0);
