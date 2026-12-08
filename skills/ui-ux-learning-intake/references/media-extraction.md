# Extracting a video source (reel, Facebook, local mp4)

The working order for turning a video into quotable content: audio for the
argument, frames for the numbers. Every command below has been run.

## 1. Try the cheap fetch first, and stop when it says login

`web_extract` on the URL. Public page posts often return full text.
Facebook `/reel/<id>`, `/share/p/...`, `/share/r/...` do not: expect
`HTTP 422 "The page is behind a login or paywall"` or a crawl timeout. Do not
retry that route — go to yt-dlp. (See `blocked-page-recovery` only for
articles and docs, not for gated video.)

## 2. Download the media

```bash
uv tool install yt-dlp            # if missing; binary lands in ~/.local/bin
export PATH="$HOME/.local/bin:$PATH"
cd "$TMPDIR/<slug>" && \
  yt-dlp --no-warnings -f "bv*[height<=1080]+ba/b" \
         --merge-output-format mp4 -o "reel.%(ext)s" "<url>"
```

A Facebook `/reel/<id>` downloads without cookies (yt-dlp rewrites the URL to
`m.facebook.com/watch?v=<id>`). Download into a slugged subdirectory of
`$TMPDIR` so cleanup is one `rm -rf`.

## 3. Frames: layout first, numbers later

```bash
ffprobe -v error -select_streams v:0 \
  -show_entries stream=width,height,r_frame_rate,duration -of default=nw=1 reel.mp4
ffmpeg -v error -i reel.mp4 -vf "fps=1,scale=400:-1,tile=4x4" -q:v 4 sheet_%02d.jpg
```

A contact sheet answers "what is the structure of this video" — talking head,
demo panel, list of items, CTA. It does **not** answer "what value is printed
on screen": at 4x4 tile each cell lands near 200 px after vision downscaling.

## 4. Audio

```bash
ffmpeg -v error -i reel.mp4 -vn -ac 1 -ar 16000 audio.wav
whisper-ctranslate2 audio.wav --model small --output_format txt --output_dir . \
  --language en --vad_filter True --device cpu --compute_type int8
```

Always pass **both** `--device cpu` and `--compute_type int8`. Without them it
tries CUDA and aborts with `Library cublas64_12.dll is not found` on any
machine without a CUDA runtime; with them a 45 s clip transcribes in seconds.
Automatic speech recognition mangles product names and CTAs ("Comment TIPS"
became "Common tips") — read the caption/description for those, and quote ASR
only for the sentences.

## 5. Read exact on-screen values

```bash
ffmpeg -v error -ss <seconds> -i reel.mp4 -frames:v 1 frame.png   # keep native size
```

Then `vision_analyze(frame.png, region=[0, y1, w, y2])`. `region` crops the
**original** pixels before any downscaling, so a 110 px tall caption band reads
at full resolution. That is the whole technique: one full frame to locate the
band, then `region` on that band.

Do not iterate by re-cropping with ffmpeg into a tiled sheet — guessing the
band costs several rounds and still loses the digits.

When ffmpeg's glob input is unavailable (`Pattern type 'glob' was selected but
globbing is not supported`), feed a numbered sequence instead:

```bash
ffmpeg -v error -start_number 1 -i "crop_%02d.png" -vf "tile=1x4" -q:v 2 band.jpg
```

## 6. Numbers are the part that must be re-read

A value that will become a rule (`scale(0.95)`, `+60 ms per item`,
`enter 250 · exit 150 ms`, `stroke-dashoffset → 0`) gets read **twice**: once on
the sheet to find it, once on a `region` zoom of a clean single frame. Reading
`0.95` as `0.96` or `+60` as `+40` writes a wrong rule that later work obeys.

## 7. Clean up

`rm -rf "$TMPDIR/<slug>"` once the note, skill and repo artifacts are written.
Videos never go into the repo (`ui-ux-builder-toolbox` rule) — only the note,
the extracted values and the code you write from them.
