# colors/

Tổ hợp màu đã dùng hoặc đã nghiên cứu. Mỗi tổ hợp có vai trò 60/30/10, bảng contrast đo bằng [`tools/contrast.py`](../tools/contrast.py), và file token CSS để copy.

Phiếu mẫu: [`_TEMPLATE.md`](_TEMPLATE.md).

## Mục lục

| Tổ hợp | Mood | Nền | Ngành | Dùng ở |
|---|---|---|---|---|
| [navy-lime-white](navy-lime-white/) | trust, technical | light + dark section | b2b, corporate | projects/phtso, portfolio Prisca |
| [vhs-cream-ink](vhs-cream-ink/) | bold, editorial | dark + light section | portfolio, fashion | chưa dùng (từ MotionSites Street Drop) |
| [neutral-ink](neutral-ink/) | calm, technical | light + dark (`data-theme`) | mọi ngành (token mặc định cho component thư viện) | `components/neutral/` |

## Nguồn tham khảo phối màu

- [Coolors](https://coolors.co) và [Realtime Colors](https://www.realtimecolors.com): thử palette trên giao diện mẫu.
- [Radix Colors](https://www.radix-ui.com/colors): thang 12 bậc có sẵn vai trò (nền, viền, chữ).
- [Tailwind palette](https://tailwindcss.com/docs/colors): thang 50–950 để suy ra tint/shade.
- [Adobe Color — Accessibility](https://color.adobe.com/create/color-accessibility): kiểm tra mù màu.

Khi tham khảo một palette trên mạng: **đo contrast trước khi lưu vào đây**. Palette đẹp trên Dribbble thường chỉ đẹp ở ô màu, còn chữ đặt lên thì không đọc được.
