# shadcn/ui — kiến trúc component library (token 2 lớp, structure/skin)

Nguồn: `github.com/shadcn-ui/ui` — MIT, commit `c666d3c`, tạo 2023-01-04, 129.9k★, 144 releases
Loại: code repo (monorepo pnpm: `apps/v4` docs+registry, `packages/shadcn` CLI, `skills/`, `templates/`)
Ngày học: 2026-12-09 · Bản quyền: **MIT** → được copy code, phải giữ credit + commit hash
Đọc hết chưa: **hết** `skills/shadcn/design-system.md` (395 dòng), `skills/shadcn/customization.md` (211); đọc một phần `registry/bases/radix/ui/{button,input,badge}.tsx` (59/18/44 dòng) và `registry/styles/style-mira.css` (grep phần button/field/input). **Chưa đọc**: `skills/shadcn/registry.md` (277), `cli.md` (291), `design-system-page.md` (268), `mcp.md`, `skills/migrate-radix-to-base/*`, toàn bộ `templates/` (10 scaffold), 8 style CSS còn lại.

## Ý chính (tối đa 7)

1. **Tách structure khỏi skin.** Component chỉ giữ *tên* variant (`cn-button-variant-default`), giá trị nằm trong CSS của từng style (`registry/styles/style-mira.css`) — đổi brand = đổi file style, **không sửa component** — `skills/shadcn/design-system.md` §Step 5 + `style-mira.css` dòng 1–60.
2. **`data-slot` / `data-variant` / `data-size` là API nội bộ.** Component tự gắn data, CSS và test chọn theo data chứ không theo class — `registry/bases/radix/ui/button.tsx:50-52`.
3. **Token 2 lớp:** `:root` / `.dark` giữ giá trị thô, `@theme inline` map sang utility (`--color-primary: var(--primary)`); component chỉ dùng biến vai trò — `apps/v4/app/globals.css:47-90`, `customization.md:18-46`.
4. **Bảng map role:** canvas→`--background`, ink→`--foreground`, CTA→`--primary`/`--primary-foreground`, hover CTA→`--primary-active` (biến MỚI), phụ→`--secondary`, dải nhạt→`--muted`, chữ phụ→`--muted-foreground`, hover ghost→`--accent`, card→`--card`, nổi→`--popover`, viền→`--border`/`--input`, focus→`--ring`, lỗi→`--destructive`, chart→`--chart-1..5`, sidebar→`--sidebar-*` — `design-system.md:137-153`.
5. **Radius: pin từng bậc, không nhân `--radius`** khi brand có thang riêng; bảng class → dùng ở đâu (sm accents, md menu item, lg button/input/tab, xl card/dialog, 2xl toast, pill badge) — `design-system.md:169-201`.
6. **Type scale phải là `@utility type-*`, KHÔNG dùng key `--text-*`** vì `cn()` coi `text-*` lạ là **màu** và drop khi đứng cạnh `text-muted-foreground`; tracking đổi px→em để giữ tỉ lệ khi size co (`-1px/48px = -0.021em`) — `design-system.md:238-260`.
7. **Chiều cao control phải đi cùng nhau.** Một giá trị 32px nằm ở **10 file** (button `h-8`/`size-8`, input, input-group, select `data-[size=default]:h-8`, native-select, combobox `min-h-8`, toggle, input-otp, tabs, menubar, command) — đổi button mà không đổi input thì form lệch hàng — `design-system.md:312-328`.

## Ví dụ cụ thể (có số liệu)

- **Button (mira style):** `.cn-button` `rounded-md border` + `focus-visible:ring-2 ring-ring/30 border-ring` + `active:translate-y-px` (dịch 1px, không scale); size: xs `h-5`, sm `h-6`, default `h-7`, lg `h-8`, icon `size-7`; variant default `bg-primary hover:bg-primary/80`; destructive `bg-destructive/10 text-destructive` (**nền pha 10%**, không phải khối đỏ đặc) — `style-mira.css`.
- **8 style hình học** (vega classic, nova compact 32–36px, maia 40px+, lyra 0–4px radius, mira dày 28–32px, luma pill+shadow mềm, rhea, sera editorial serif) — `design-system.md:68-78`. Style quyết định thứ token **không chạm tới**: padding, density, độ bo, độ nổi.
- **Dark mode là scope:** `@custom-variant dark (&:is(.dark *))` → `className="dark"` trên **một section** là mọi component bên trong dùng token tối (dải footer, card pricing nổi bật) — `design-system.md:262-265`.
- **Focus 2 kiểu:** ring alpha (`ring-ring/30` + `border-ring`) cho field; outline đặc + offset cho action, dùng rule **unlayered** để thắng `outline-none`, và `--tw-ring-shadow: 0 0 #0000` để tắt ring — `design-system.md:267-291`.
- **Trap thật khi build design system page:** `Command` tự scroll item đầu vào view khi mount (trang nhảy), `Sidebar` mặc định `fixed` thoát khung preview, `SelectValue` hiện raw value, `Slider` `defaultValue` số → 2 thumb chồng, `Calendar` (ui-sdk) dùng chuỗi ISO không phải `Date` — `design-system.md:348-362`. Kiểm chứng bằng `scrollY === 0` sau khi load.
- **Update an toàn:** `add button --dry-run` / `--diff button.tsx` trước khi ghi đè — `customization.md:198-211`.

## Áp dụng được vào đâu

| Ý | Dự án / thư mục |
|---|---|
| Structure/skin + data-attributes | `components/neutral/*` (đợt 2: button, badge, alert, field) |
| Bảng map role + token 2 lớp | `colors/neutral-ink/tokens.css`, palette brand sau này |
| Chiều cao control đi cùng nhau | mọi form trong `components/` |
| Focus ring/outline | tất cả component có tương tác |
| Radius pin / type utility | khi làm design system riêng cho PHTSO hoặc portfolio |
| Skill | `ui-component-library` (mới) |

## Kiểm chứng

| Ý | Cách kiểm | Kết quả |
|---|---|---|
| Chiều cao button khớp size | đo `getBoundingClientRect` demo | 28 / 32 / 36 / 44 px đúng |
| Field cao bằng button | đo trong browser | **36px** sau khi sửa `box-sizing` (trước: 38px → lệch 2px) |
| Hover thật | CDP `Input.dispatchMouseEvent` | nền `rgb(24,24,27)` → `oklab(...)` |
| Focus thật | Tab qua CDP | `:focus-visible = true`, outline `2px` offset 2px |
| ARIA nối tự động (field) | đọc DOM | `id` ↔ `for` khớp, `aria-describedby` = hint, `aria-invalid` chỉ ở ô lỗi, error `role="alert"` |
| React render sạch | `tools/react-check` 4 entry | `window.__errs = []`, root có 1 con |
| Contrast | `tools/contrast.py` | accent/nền 17.72:1; viền control 4.83:1 (trắng) / 3.96:1 (tối); danger 6.57:1; success 5.69:1 |
| Không tràn | 375 / 768 / 1280 | `scrollWidth == clientWidth` cả 3 mốc (sau khi sửa) |
| XSS | gõ `<img src=x onerror=alert(1)>` vào input | `window.__xss = 0`, output có 0 phần tử con |
| Registry/CLI (`registry.md`, `cli.md`) | chưa đọc | **chưa kiểm chứng** |
| 8 style CSS còn lại, 10 template | chưa đọc | **chưa kiểm chứng** |

## Câu hỏi còn mở

- Có nên port cả **8 style** thành 8 biến thể dung lượng cho `components/neutral` (đổi `styles.css` là ra nova/lyra/sera)? Hiện chỉ làm 1 bản neutral.
- `registry.json` + CLI `add --diff` là cách phân phối component; repo Khôi copy tay. Có đáng dựng registry nội bộ khi có ~20 component không?
- shadcn v4 chuyển sang **Base UI / UI SDK** (không chỉ Radix) — `bases/{base,radix,aria,ui-sdk}`. Có ảnh hưởng gì nếu sau này Khôi dùng Base UI?
- `skills/shadcn/design-system-page.md` mô tả trang showcase component — có nên làm `components/gallery.html` sớm hơn mốc 20 component?

## Quyết định cho từng ý

| Ý | Thành | Vị trí |
|---|---|---|
| Structure/skin + data-slot | skill + 4 component | `ui-component-library`; `components/neutral/{action/button,data-display/badge,feedback/alert,form/field}/` |
| Token 2 lớp + bảng map role | skill | `ui-component-library` §3 |
| Radius pin, type utility, focus | skill | `ui-component-library` §4–7 |
| Control heights đi cùng nhau | skill + CSS | `ui-component-library` §6 |
| `box-sizing` + truncate (lỗi tự gặp) | skill pitfalls + component | `ui-component-library` §Pitfalls |
| Registry/CLI/style variants | bỏ lần này | ghi "chưa kiểm chứng" |
