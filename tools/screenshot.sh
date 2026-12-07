#!/usr/bin/env bash
# Screenshot a local HTML file (or URL) with headless Chrome/Edge.
#
# Usage: bash tools/screenshot.sh <file.html|url> <out.png> [width] [height]
#   bash tools/screenshot.sh animations/fade-up-reveal/demo.html /tmp/shot.png 1280 900
#   bash tools/screenshot.sh page.html mobile.png 375 812
set -euo pipefail

src="${1:?input html or url}"
out="${2:?output png}"
w="${3:-1440}"
h="${4:-900}"

browser=""
for c in \
  "/c/Program Files/Google/Chrome/Application/chrome.exe" \
  "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" \
  "$(command -v google-chrome 2>/dev/null || true)" \
  "$(command -v chromium 2>/dev/null || true)"; do
  [[ -n "$c" && -x "$c" ]] && { browser="$c"; break; }
done
[[ -z "$browser" ]] && { echo "error: Chrome/Edge not found" >&2; exit 1; }

to_native() {  # Chrome on Windows needs C:/... paths, not /c/...
  if command -v cygpath >/dev/null 2>&1; then cygpath -m "$1"; else echo "$1"; fi
}

if [[ "$src" =~ ^https?:// ]]; then
  url="$src"
else
  abs="$(cd "$(dirname "$src")" && pwd)/$(basename "$src")"
  url="file:///$(to_native "$abs")"
fi
mkdir -p "$(dirname "$out")"
out_abs="$(cd "$(dirname "$out")" && pwd)/$(basename "$out")"

# timeout: a site that never goes idle would otherwise hang the shell
timeout 40 "$browser" --headless=new --disable-gpu --hide-scrollbars \
  --no-first-run --no-default-browser-check \
  --window-size="$w,$h" --virtual-time-budget=5000 \
  --screenshot="$(to_native "$out_abs")" "$url" >/dev/null 2>&1 || true

[[ -s "$out_abs" ]] && echo "wrote $out_abs (${w}x${h})" || { echo "error: no screenshot produced" >&2; exit 1; }
