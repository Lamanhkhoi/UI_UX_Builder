#!/usr/bin/env python3
"""WCAG 2.x contrast checker.

Usage:
  python tools/contrast.py "#30D848" "#FFFFFF"
  python tools/contrast.py --table "#0A2338" "#30D848" "#FFFFFF"   # every pair

Prints the ratio and whether it passes AA / AAA for normal and large text.
Large text = >= 24px regular or >= 18.66px (14pt) bold.
"""
import argparse
import itertools
import sys


def _channel(c: float) -> float:
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def luminance(hex_color: str) -> float:
    h = hex_color.strip().lstrip("#")
    if len(h) == 3:
        h = "".join(ch * 2 for ch in h)
    if len(h) != 6:
        raise ValueError(f"not a hex colour: {hex_color!r}")
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    return 0.2126 * _channel(r) + 0.7152 * _channel(g) + 0.0722 * _channel(b)


def ratio(fg: str, bg: str) -> float:
    a, b = sorted((luminance(fg), luminance(bg)), reverse=True)
    return (a + 0.05) / (b + 0.05)


def verdict(r: float) -> str:
    if r >= 7:
        return "AAA"
    if r >= 4.5:
        return "AA"
    if r >= 3:
        return "AA large only"
    return "FAIL"


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("colors", nargs="+", help="hex colours, e.g. #0A2338")
    ap.add_argument("--table", action="store_true", help="check every pair of the given colours")
    args = ap.parse_args(argv)

    if args.table:
        pairs = list(itertools.combinations(args.colors, 2))
    else:
        if len(args.colors) != 2:
            ap.error("give exactly 2 colours, or use --table")
        pairs = [tuple(args.colors)]

    print(f"{'foreground':<10} {'background':<10} {'ratio':>7}  verdict")
    for fg, bg in pairs:
        r = ratio(fg, bg)
        print(f"{fg:<10} {bg:<10} {r:>6.2f}:1  {verdict(r)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
