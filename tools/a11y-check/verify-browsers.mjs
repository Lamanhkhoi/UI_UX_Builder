// verify-browsers.mjs — như verify.mjs nhưng chạy Firefox và WebKit (Playwright).
// Lý do có file riêng: Chromium dùng puppeteer-core + Chrome có sẵn (không tải gì);
// Firefox/WebKit phải dùng engine của Playwright (đã tải qua `npx playwright install`).
//
// Dùng:
//   node verify-browsers.mjs                → chạy cả firefox + webkit
//   node verify-browsers.mjs --engine firefox
//   node verify-browsers.mjs --engine webkit --only dialog
//
// Kiểm giống hệt bản Chromium: lỗi console, tràn ngang 375/768/1280, axe WCAG 2.1 AA.

import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { fileURLToPath } from "node:url";
import { firefox, webkit } from "playwright";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const AXE = require.resolve("axe-core/axe.min.js");
const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "..", "..");

// WebKit (và đôi khi Firefox) chặn tải CSS/ES module qua file:// vì CORS —
// "Cross origin requests are only supported for HTTP". Nên phục vụ repo qua HTTP nội bộ.
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".json": "application/json",
  ".woff2": "font/woff2",
};

const server = http.createServer((req, res) => {
  try {
    const urlPath = decodeURIComponent(new URL(req.url, "http://x").pathname);
    const filePath = path.resolve(repo, "." + urlPath);
    if (!filePath.startsWith(repo)) {
      res.writeHead(403).end("forbidden");
      return;
    }
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.writeHead(404).end("not found");
      return;
    }
    res.writeHead(200, { "Content-Type": MIME[path.extname(filePath)] || "application/octet-stream" });
    fs.createReadStream(filePath).pipe(res);
  } catch (e) {
    res.writeHead(500).end(String(e));
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const PORT = server.address().port;
const baseUrl = `http://127.0.0.1:${PORT}`;

const args = process.argv.slice(2);
const only = args.includes("--only") ? args[args.indexOf("--only") + 1] : null;
const engineArg = args.includes("--engine") ? args[args.indexOf("--engine") + 1] : null;
const engines = engineArg ? [engineArg] : ["firefox", "webkit"];
const WIDTHS = [375, 768, 1280];

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git" || entry.name === "out") continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (path.relative(repo, p).startsWith("learn" + path.sep + "sources")) continue;
      walk(p, out);
    } else if (entry.name === "demo.html" || entry.name === "gallery.html") {
      out.push(p);
    }
  }
  return out;
}

const files = walk(repo)
  .filter((f) => !only || path.relative(repo, f).includes(only))
  .sort();

console.log(`engine: ${engines.join(", ")} · ${files.length} file`);

let totalFail = 0;

for (const name of engines) {
  const launcher = name === "firefox" ? firefox : webkit;
  let browser;
  try {
    browser = await launcher.launch();
  } catch (e) {
    console.log(`\n[${name}] KHÔNG KHỞI ĐỘNG ĐƯỢC: ${String(e).split("\n")[0]}`);
    console.log("  → chạy: npx playwright install " + name);
    totalFail++;
    continue;
  }

  console.log("\n" + "=".repeat(78) + `\n${name.toUpperCase()}\n` + "=".repeat(78));
  let failed = 0;

  for (const file of files) {
    const rel = path.relative(repo, file).replaceAll("\\", "/");
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    const errs = [];
    page.on("console", (m) => {
      if (m.type() === "error") errs.push(m.text().slice(0, 160));
    });
    page.on("pageerror", (e) => errs.push(String(e).slice(0, 160)));

    await page.goto(`${baseUrl}/${rel}`, { waitUntil: "load", timeout: 15000 });
    await page.waitForTimeout(350);

    const overflow = {};
    for (const w of WIDTHS) {
      await page.setViewportSize({ width: w, height: 900 });
      await page.waitForTimeout(220);
      overflow[w] = await page.evaluate(() => ({
        sw: document.documentElement.scrollWidth,
        cw: document.documentElement.clientWidth,
      }));
    }

    await page.setViewportSize({ width: 1280, height: 900 });
    await page.addScriptTag({ path: AXE });
    const axe = await page.evaluate(async () => {
      const r = await window.axe.run(document, {
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
      });
      return r.violations
        .filter((v) => v.impact === "serious" || v.impact === "critical")
        .map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, help: v.help.slice(0, 80) }));
    });

    const bad = Object.entries(overflow).filter(([, v]) => v.sw > v.cw);
    if (errs.length || bad.length || axe.length) {
      failed++;
      console.log(`FAIL  ${rel}`);
      errs.forEach((e) => console.log(`        console: ${e}`));
      bad.forEach(([w, v]) => console.log(`        tràn ngang @${w}px: ${v.sw} > ${v.cw}`));
      axe.forEach((v) => console.log(`        axe[${v.impact}] ${v.id} ×${v.n} — ${v.help}`));
    }
    await context.close();
  }

  console.log("-".repeat(78));
  console.log(`${name}: ${files.length - failed}/${files.length} file sạch`);
  totalFail += failed;
  await browser.close();
}

process.exit(totalFail ? 1 : 0);
