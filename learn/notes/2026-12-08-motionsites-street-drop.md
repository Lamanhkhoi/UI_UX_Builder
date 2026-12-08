# MotionSites — thư viện design + kỹ thuật dựng web "award-level"

Nguồn: `github.com/Motionsites-AI/claude-skill` (skill 16 design + 76 video nền + 58 công thức), `github.com/Motionsites-AI/street-drop` (spec 1 trang streetwear đầy đủ số liệu), `motionsites.ai` (catalog ~500+ design trả phí + bản free)
Ngày học: 2026-12-08

## Ý chính (≤ 7 dòng)

1. Trang AI trông "average" vì bắt đầu từ ý tưởng mơ hồ và không có media thật. Cách của họ: chọn **một design đã hoàn chỉnh** làm tham chiếu → thay copy/màu/media của mình → dựng → **chụp ảnh và tự sửa một vòng**.
2. "Taste rules có số": H1 72–96px, line-height 0.95, tracking −0.02…−0.05em; H1 gấp 5–6 lần body; body 14–18px; nhãn 10–13px + tracking +0.15…0.3em.
3. Một màn đầu chỉ một ý: mark + nav + H1 + sub + 1–2 CTA + một mặt phẳng media. Không card, không stat grid ở màn đầu.
4. Nền trang **bằng màu mép của media** → không cần overlay, không flash trắng khi tải.
5. Màu: 1 nền + 1 chữ + 1–2 xám + tối đa 1 accent dùng ở ≤ 3 loại phần tử. Cấm gradient tím, glow orb, blob, bóng đổ dày.
6. Motion: vào 0.6–1.1s ease-out `cubic-bezier(.22,1,.36,1)`, bước 0.1–0.2s, xong ~1.5s; hover ≤ 1.05 scale, `:active` 0.97; **exit nhanh hơn enter** (250/150ms).
7. Kỹ thuật nặng (scrub, drag wall, fly-open) có số liệu riêng: spring `k=26 c=10`, drag `k=300 c=34.6`, settle `k=90 c=18`, bước tích phân 1/240s, velocity lấy 100ms cuối cap 14 pitch/s, blur `speed/230` cap 8px.

## Ví dụ cụ thể

- **Artboard unit:** `--u: calc(100vw / 1440)`; nav `max(12px, 17u)`. Cả layout scale như artboard, không cần 12 media query.
- **Frame-accurate scrub:** tải mp4 thành Blob → `URL.createObjectURL` → mỗi lần chỉ seek một frame, chờ `seeked` mới seek tiếp → `currentTime = (frame + 0.5) / 24`; theo dõi frame thật bằng `requestVideoFrameCallback`. Map scroll → frame bằng monotone cubic Hermite qua (0→0), (0.75→29), (1.10→36), (1.75→78), (2.25→120).
- **Wrap-around wall:** pitch = 174.7u (cột) / 308.5u (hàng); khoá trục ở 6px; clone cách một line-length; blur có hướng, hàng blur ngang, cột blur dọc.
- **Shared-element fly-open:** render ở hộp đích → áp transform nghịch về đúng rect nguồn → animate về identity 0.85s `cubic-bezier(.76,0,.24,1)`; đóng 0.7s; push history để Back đóng được.
- **CRT overlay:** dot mask 6×6 tile 3.04px `multiply` 0.58 + vignette `rgb(0 0 18/.34)` + grain `feTurbulence` 0.9 `overlay` 0.5.
- **Bảng lỗi cần chống:** white flash, loop seam, chữ không đọc được trên video, 100vh clipping mobile, scrubbed-video jitter, animation tranh nhau, trang trắng khi JS lỗi, horizontal scroll, menu mở mà trang vẫn cuộn.

## Áp dụng được vào đâu

- `styles/cinematic-video-hero/` — công thức phong cách (đã tạo).
- `colors/vhs-cream-ink/` — palette + contrast đo thật (đã tạo).
- `animations/wrap-around-drag-wall/` — demo chạy được + README số liệu (đã tạo).
- Skill Hermes: `cinematic-scroll-motion` (mới) + `motionsites-web-builder` (đã có từ 26/11, dùng như **library**, không dùng workflow của nó).
- Portfolio cá nhân / Green Bowl landing: dùng được phần craft rules ngay, không cần 3D.

## Câu hỏi còn mở

- 16 example + 58 recipe là bản free sample © MotionSites (chỉ instruction/code là MIT) → **không** đẩy nguyên vào repo public. Khi repo private mới cân nhắc copy `examples/`.
- Có nên tự viết demo cho `shared-element-fly` và `scroll-scrub` (cần video asset, repo cấm commit video)? Hiện chỉ có spec + số liệu.
- MotionSites MCP (trả phí) có đáng không: 500+ prompt + backgrounds. Chưa thử.

## Đề xuất

- **Skill:** đã tạo `cinematic-scroll-motion` (số liệu + code + failure modes).
- **Style:** đã tạo `cinematic-video-hero`.
- **Color:** đã tạo `vhs-cream-ink` (contrast đo bằng `tools/contrast.py`).
- **Animation:** đã tạo `wrap-around-drag-wall` (demo + test thật).
- **Không giữ:** danh mục 500 design trả phí trên motionsites.ai (chỉ là catalog, cần tài khoản).
