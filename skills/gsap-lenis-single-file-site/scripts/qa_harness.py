# QA harness for browser_exec (Hermes browser-use).
# Load INSIDE a browser_exec call so js/cdp/capture_screenshot/goto_url are in scope:
#   exec(open(r'<skill_dir>/scripts/qa_harness.py', encoding='utf-8').read())
# Every browser_exec call is a fresh interpreter AND may get a fresh CDP session: re-exec this file and call
# qa_setup() at the top of EVERY call that reloads/navigates, or errors are silently not captured.
# Do not import it as a module (agent_helpers.py functions cannot see the browser helpers -> NameError).
import time, json, os, shutil

# Guarded error hook: addScriptToEvaluateOnNewDocument accumulates per CDP session, so a second
# registration of a `const` hook throws "Identifier already declared" and pollutes the error list.
QA_ERR_HOOK = r"""if(!window.__qaHook){window.__qaHook=1;window.__errs=[];var __oe=console.error;
console.error=function(){window.__errs.push('console: '+[].map.call(arguments,function(x){return x&&x.stack?x.stack:String(x)}).join(' '));__oe.apply(console,arguments)};
addEventListener('error',function(e){window.__errs.push('error: '+(e.error&&e.error.stack||e.message||(e.target&&(e.target.src||e.target.href))))},true);
addEventListener('unhandledrejection',function(e){window.__errs.push('reject: '+(e.reason&&e.reason.stack||e.reason))});}"""

VIEWPORTS = {'desktop': (1440, 900, False), 'mobile': (390, 844, True), 'tablet': (820, 1180, True)}

def qa_setup():
    cdp('Page.enable')
    cdp('Page.addScriptToEvaluateOnNewDocument', source=QA_ERR_HOOK)

def qa_viewport(name='desktop'):
    w, h, m = VIEWPORTS[name]
    cdp('Emulation.setDeviceMetricsOverride', width=w, height=h, deviceScaleFactor=1, mobile=m)
    cdp('Emulation.setTouchEmulationEnabled', enabled=m)

def qa_reduced_motion(on=True):
    cdp('Emulation.setEmulatedMedia', features=[{'name': 'prefers-reduced-motion', 'value': 'reduce' if on else 'no-preference'}])

def qa_open(url, storage=None, wait=4.0):
    """Navigate, set local/session storage (needs a real origin first), hard reload (plain reload served stale HTML)."""
    goto_url(url); time.sleep(1.2)
    if storage:
        js(';'.join(f"{k}.setItem({json.dumps(a)},{json.dumps(b)})" for k, a, b in storage))
    cdp('Page.reload', ignoreCache=True); time.sleep(wait)

def qa_scroll(target, wait=1.8):
    """target = px number or CSS selector. Returns the y used."""
    if isinstance(target, str):
        y = js(f"(() => {{ const e = document.querySelector({json.dumps(target)}); return e ? e.getBoundingClientRect().top + scrollY : 0 }})()")
    else:
        y = target
    js(f"window.scrollTo(0, {int(y)})"); time.sleep(wait)
    return y

def qa_sweep(step=700, pause=0.06):
    """Scroll the whole page once so every once-only trigger fires, then return to top."""
    js(f"(async () => {{ const H = document.documentElement.scrollHeight; for (let y = 0; y < H; y += {step}) {{ window.scrollTo(0, y); await new Promise(r => setTimeout(r, {int(pause*1000)})); }} window.scrollTo(0, 0); }})()")
    time.sleep(1.2)

def qa_health():
    """One-shot page health: errors, 4xx, overflow, triggers, pins, empty i18n nodes, h1 count, hidden content."""
    return js(r"""(() => {
      const ST = window.ScrollTrigger;
      return {
        url: location.hash || location.pathname, lang: document.documentElement.lang, title: document.title,
        errs: window.__qaHook ? (window.__errs || []).slice(0, 5) : 'NO HOOK: call qa_setup() in this same browser_exec call before navigating',
        http4xx: performance.getEntriesByType('resource').filter(e => e.responseStatus >= 400).map(e => e.responseStatus + ' ' + e.name.slice(0, 90)),
        overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        triggers: ST ? ST.getAll().length : null, pins: ST ? ST.getAll().filter(s => s.pin).length : null,
        spacers: document.querySelectorAll('.pin-spacer').length,
        emptyI18n: [...document.querySelectorAll('[data-i18n]')].filter(e => !e.textContent.trim()).length,
        h1: document.querySelectorAll('main h1').length,
        brokenImgs: [...document.images].filter(i => i.complete && i.getAttribute('src') && i.naturalWidth === 0).length,
        ariaOnP: document.querySelectorAll('p[aria-label], span[aria-label]:not([role])').length
      };
    })()""")

def qa_snap(name, outdir):
    os.makedirs(outdir, exist_ok=True)
    p = os.path.join(outdir, name)
    shutil.copy(capture_screenshot(), p)
    return p

def qa_sheet(paths, out, cols=2, scale=0.5):
    """Stitch screenshots into one image so a single vision_analyze call reviews many states."""
    from PIL import Image
    ims = [Image.open(p).convert('RGB') for p in paths]
    tw, th = int(ims[0].width * scale), int(ims[0].height * scale)
    rows = (len(ims) + cols - 1) // cols
    S = Image.new('RGB', (cols * tw + (cols - 1) * 6, rows * th + (rows - 1) * 6), (255, 0, 255))
    for i, im in enumerate(ims):
        S.paste(im.resize((tw, th)), ((i % cols) * (tw + 6), (i // cols) * (th + 6)))
    S.save(out)
    return out

def qa_snap_sections(targets, out, outdir, prefix='s', cols=2, scale=0.5, wait=1.8):
    paths = []
    for i, t in enumerate(targets):
        qa_scroll(t, wait)
        paths.append(qa_snap(f'{prefix}-{i}.png', outdir))
    return qa_sheet(paths, out, cols, scale)

def qa_matrix(base, routes, langs, set_lang_js, sweep=True, route_wait=2.4):
    """Route x language regression. set_lang_js: JS template with {lang}, e.g. a click on the toggle.
    Returns list of health dicts; compare triggers/spacers across repeat visits to catch leaks."""
    rows = []
    for lang in langs:
        js(set_lang_js.format(lang=lang)); time.sleep(1)
        for r in routes:
            js(f"location.hash = {json.dumps(r)}"); time.sleep(route_wait)
            if sweep: qa_sweep()
            h = qa_health(); h['route'] = r; rows.append(h)
    return rows

def qa_reload_from_scrolled(url, heading='main h1', settle=4.5):
    """Real-user case: F5 while scrolled deep. Browsers restore scroll before the app boots, which made
    ScrollTrigger.create throw inside gsap.context and left the hero h1 masked. Expect y==0 and stuck==0."""
    goto_url(url); time.sleep(3.5)
    js("window.scrollTo(0, document.documentElement.scrollHeight)"); time.sleep(1)
    cdp('Page.reload', ignoreCache=True); time.sleep(settle)
    return js(f"""(() => ({{ y: Math.round(scrollY), stuck: [...document.querySelectorAll({json.dumps(heading + ' .sl')})].filter(l => /1[0-9]{{2}}%/.test(l.style.transform)).length,
      hook: !!window.__qaHook, errs: (window.__errs || []).slice(0, 3) }}))()""")

def qa_lines(selector):
    """Rendered line count of a text block (headline line limits)."""
    return js(f"""(() => {{ const h = document.querySelector({json.dumps(selector)}); if (!h) return null; const cs = getComputedStyle(h);
      return Math.round((h.getBoundingClientRect().height - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)) / parseFloat(cs.lineHeight)); }})()""")
