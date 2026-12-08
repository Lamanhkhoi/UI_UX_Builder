#!/usr/bin/env python3
"""HSB / saturation / contrast checker for visual design rules.

Why this exists: two popular rule sets give numbers that are hard to check by
eye — Anthony Hobday's "keep container colours within brightness limits"
(<=12% HSB brightness apart on dark UIs, <=7% on light) and "saturate your
neutrals" (<5% HSB saturation). `contrast.py` only does WCAG ratios, so this
covers the HSB side.

Usage
  python tools/palette-check.py "#0B0D10" "#141515" "#F7F3E6"
  python tools/palette-check.py --pair "#0B0D10" "#141515"
  python tools/palette-check.py --json "#0B0D10" "#141515"

  --pair FG BG   report brightness delta + contrast for one pair
  --json         machine-readable output
  --light        interpret the pair as a light interface (7% limit, not 12%)

Exit code is 1 when a --pair check fails its limit, so it can gate a script.
"""
import colorsys
import json
import sys


def hex_to_rgb(h):
    h = h.strip().lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    if len(h) != 6:
        raise ValueError(f"bad hex: #{h}")
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))


def hsb(hex_color):
    r, g, b = hex_to_rgb(hex_color)
    h, s, v = colorsys.rgb_to_hsv(r, g, b)
    return round(h * 360), round(s * 100, 1), round(v * 100, 1)


def rel_lum(hex_color):
    def chan(c):
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = hex_to_rgb(hex_color)
    return 0.2126 * chan(r) + 0.7152 * chan(g) + 0.0722 * chan(b)


def contrast(a, b):
    la, lb = rel_lum(a), rel_lum(b)
    hi, lo = max(la, lb), min(la, lb)
    return round((hi + 0.05) / (lo + 0.05), 2)


def main(argv):
    args = [a for a in argv[1:] if not a.startswith("--")]
    flags = {a for a in argv[1:] if a.startswith("--")}
    as_json = "--json" in flags
    light = "--light" in flags

    if "--pair" in flags:
        if len(args) != 2:
            sys.exit("usage: --pair FG BG")
        fg, bg = args
        dv = abs(hsb(fg)[2] - hsb(bg)[2])
        limit = 7 if light else 12
        ok = dv <= limit
        row = {"fg": fg, "bg": bg, "brightness_delta": round(dv, 1),
               "limit": limit, "within_limit": ok,
               "contrast": contrast(fg, bg), "mode": "light" if light else "dark"}
        if as_json:
            print(json.dumps(row, indent=2))
        else:
            print(f"{fg} on {bg}: Δbrightness {dv:.1f}% (limit {limit}%) "
                  f"→ {'OK' if ok else 'OVER'}; contrast {contrast(fg, bg)}:1")
        return 0 if ok else 1

    if not args:
        sys.exit(__doc__)

    rows = []
    for c in args:
        h, s, v = hsb(c)
        rows.append({"hex": c.lower(), "hue": h, "saturation": s, "brightness": v})

    if as_json:
        print(json.dumps(rows, indent=2))
        return 0

    print(f"{'hex':9} {'H':>4} {'S%':>6} {'B%':>6}")
    for r in rows:
        print(f"{r['hex']:9} {r['hue']:>4} {r['saturation']:>6} {r['brightness']:>6}")

    # neutral warning: a colour qualifies as a "neutral" when saturation is low
    neutral = [r for r in rows if r["saturation"] < 25]
    if neutral:
        over = [r for r in neutral if r["saturation"] > 5]
        msg = "saturation of low-chroma colours: " + ", ".join(
            f"{r['hex']} {r['saturation']}%" for r in neutral)
        if over:
            msg += "  ← above the <=5% 'saturate your neutrals' guidance"
        print("\n" + msg)

    # brightness spread between the darkest and lightest colour
    if len(rows) > 1:
        vs = sorted(r["brightness"] for r in rows)
        print(f"brightness spread: {vs[-1] - vs[0]:.1f}% (distinct steps want >=~10%)")

    # contrast matrix for the first colour against the rest
    print("\ncontrast vs first colour:")
    for r in rows[1:]:
        print(f"  {rows[0]['hex']} / {r['hex']}: {contrast(rows[0]['hex'], r['hex'])}:1")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
