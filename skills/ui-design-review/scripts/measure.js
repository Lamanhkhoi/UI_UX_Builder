// Evaluate in the page (CDP Runtime.evaluate / js()). Returns readability + effect metrics.
(() => {
  const parse = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; };
  const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const bgOf = (el) => { const layers = []; for (let e = el; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c && c[3] > 0) { layers.push(c); if (c[3] >= 1) break; } } let base = [255, 255, 255]; for (const c of layers.reverse()) base = base.map((v, i) => v * (1 - c[3]) + c[i] * c[3]); return base; };
  let texts = 0, belowAA = 0, tiny = 0; const sizes = {}, samples = [];
  for (const el of document.querySelectorAll('body *')) {
    const t = [...el.childNodes].filter((x) => x.nodeType === 3).map((x) => x.textContent.trim()).join('');
    if (t.length < 2) continue; const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); if (!r.width || cs.visibility === 'hidden') continue;
    const fg = parse(cs.color); if (!fg) continue; const bg = bgOf(el); const f = fg.slice(0, 3).map((v, i) => v * fg[3] + bg[i] * (1 - fg[3]));
    const L1 = lum(f), L2 = lum(bg); const cr = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05); const fs = parseFloat(cs.fontSize);
    texts++; sizes[Math.round(fs)] = (sizes[Math.round(fs)] || 0) + 1; if (fs < 12) tiny++;
    const need = fs >= 24 || (fs >= 18.66 && +cs.fontWeight >= 700) ? 3 : 4.5;
    if (cr < need) { belowAA++; if (samples.length < 6) samples.push(`${t.slice(0, 30)} ${cr.toFixed(1)}:1 ${fs}px`); }
  }
  let backdrop = 0, infinite = 0;
  for (const e of document.querySelectorAll('*')) { const c = getComputedStyle(e); if (c.backdropFilter && c.backdropFilter !== 'none') backdrop++; if (c.animationName !== 'none' && c.animationIterationCount === 'infinite') infinite++; }
  return { texts, belowAA, tiny, sizes, samples, backdrop, infinite, scrollWidth: document.documentElement.scrollWidth };
})()
