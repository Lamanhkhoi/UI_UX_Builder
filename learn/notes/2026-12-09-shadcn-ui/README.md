# shadcn/ui — kiến trúc component library (token 2 lớp, structure/skin)

Nguồn: `github.com/shadcn-ui/ui` — MIT, commit `c666d3c`, tạo 2023-01-04, 129.9k★, 144 releases
Loại: code repo (monorepo pnpm: `apps/v4` docs+registry, `packages/shadcn` CLI, `skills/`, `templates/`)
Ngày học: 2026-12-09 · Bản quyền: **MIT** → được copy code, phải giữ credit + commit hash
Đọc hết chưa: **5/9 file skill đã đọc hết** — `skills/shadcn/design-system.md` (395 dòng), `customization.md` (211), `registry.md` (277), `cli.md` (291), `design-system-page.md` (268) = **1.442 dòng toàn văn**; đọc một phần `registry/bases/radix/ui/{button,input,badge}.tsx` + grep `style-*.css`. **Chưa đọc**: `mcp.md` (105), `skills/migrate-radix-to-base/*` (2.789 dòng), 7/8 `style-*.css`, `templates/` (268 file), 387 file `.mdx` docs, phần lớn `apps/v4/app`.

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

## Phân phối & trang showcase (đọc tiếp 2026-12-09)

Ba file đọc nốt, và cái đáng giá nhất trong đó là **cách họ nghĩ về "style"**.

### Style = hình học, theme = màu (bằng chứng đo được)

Cùng component `button`, cùng tên `variant`/`size`, 8 file style cho ra 8 hình học khác nhau (`registry/styles/style-*.css`, grep `.cn-button` / `.cn-button-size-default` / `.cn-button-size-lg`):

| style | default | lg | radius | text |
|---|---|---|---|---|
| mira | **28px** | 32px | md | 12px |
| nova | 32px | 36px | lg 8px | 14px |
| lyra | 32px | 36px | **0** | 12px |
| rhea | 32px | 36px | 2xl | 14px |
| vega | 36px | 40px | md | 14px |
| maia / luma | 36px | 40px | **pill** | 14px |
| sera | **40px** | 44px | **0** | 12px |

Biên độ 28 → 40px (1.43×), radius 0 → pill. → **height/padding/radius/font-size thuộc style layer, không thuộc token**. Token lo màu + dark mode.

Demo chứng minh (đo thật bằng `getBoundingClientRect`): `demo.html` — cùng markup `.ui-btn`, ba khung đặt 4 biến CSS → ra **28 / 36 / 40px**, bo 6/8/12, chữ 12/14/14. Ảnh: `preview.png`.

Chi tiết màu: `destructive` của mira là `bg-destructive/10` + `text-destructive` (**nền pha 10%**, không phải khối đỏ đặc) — khối đỏ đặc tranh chỗ attention với CTA chính.

### Registry: phân phối không copy tay

Hai dạng: **source** (`registry.json` do mình viết, có thể `include`) và **built** (`public/r/*.json` cho consumer).

```json
{ "$schema": "https://ui.shadcn.com/schema/registry.json",
  "name": "acme", "homepage": "https://acme.com",
  "items": [{ "name": "login-form", "type": "registry:block",
    "dependencies": ["zod"], "registryDependencies": ["button", "input"],
    "files": [{ "path": "blocks/login-form.tsx", "type": "registry:block" }],
    "cssVars": { "light": { "brand": "oklch(0.62 0.18 250)" } } }] }
```

Các rule đáng nhớ — `registry.md` dòng 129–196:
- `registryDependencies` là **địa chỉ item**, không phải path: `button` (official shadcn), `@acme/card` (namespace), `owner/repo/item#ref` (GitHub). **Không** `./bar`.
- Địa chỉ kết thúc `.json` → bị coi là **file path**, không phải item (`acme/ui/data/schema.json`).
- Item type: `registry:ui|block|lib|hook|file|page|theme|style|font|item`; `registry:file`/`page` bắt buộc có `target`.
- `cssVars` mang `light`/`dark` → component đi kèm theme của nó.
- **GitHub registry phải resolve ref → commit SHA trước** (`git ls-remote`) rồi đọc mọi file ở SHA đó: `raw.githubusercontent.com` cache ref dạng branch vài phút → cài nhiều file có thể trộn 2 commit (`registry.md:218-237`).
- Trùng tên item ở 2 file `include` → **fail cả registry** (không shadow âm thầm).

### CLI: xem trước, đừng fetch tay

`cli.md` dòng 66 cảnh báo rõ: **không tự fetch raw file từ GitHub** để so sánh. Dùng `add <item> --dry-run` (xem sẽ ghi gì), `--diff <file>` (implied dry-run, diff được cả `globals.css`), `--view` (xem source), `registry validate`.

Đổi preset có 3 chế độ (`cli.md:283-289`): `apply` (ghi đè hết), `init --force --no-reinstall` + smart merge (giữ sửa local), hoặc skip (chỉ config + CSS vars). Preset code là **opaque** — không decode thủ công.

`--base` (`base`|`radix`|`aria`|`ui-sdk`) đổi **API component**, không phải chỉ tuỳ chọn build → đổi base là đổi props.

### Trang design system (áp cho `components/gallery.html` sau này)

`design-system-page.md` — trật tự bắt buộc: **foundations → components → compositions**. 8 principle đáng nhớ nhất:
1. Foundation trước (màu/typo/spacing/radius/elevation/motion/icon).
2. **Role, không phải palette**: mỗi màu hiện thành cặp surface + foreground + contrast đo được; palette thô để sau.
3. Mở đầu bằng ca thường gặp, rồi variant theo thứ tự ưu tiên, rồi size, rồi state.
4. **Pin state không cần tương tác** bằng `data-preview` (override `hover`/`focus-visible`/`active` qua `@custom-variant`), nhãn state đặt ngoài component.
5. **Không render mọi tổ hợp**: primitive = ma trận variant × state; composed = ví dụ điển hình + thêm dần. Material 3 đã cắt từ 700+ variant xuống ~45.
6. Nội dung thật, gồm ca xấu: chữ dài, rỗng, lỗi, loading.
7. Kết bằng **recipe của DESIGN.md** + 1 màn hình thật dựng chỉ từ token + component — nếu không dựng được thì mapping token còn thiếu.
8. Biến Do/Don't thành cặp render cạnh nhau, "Don't" dùng chữ `destructive`, không thêm màu mới.

Bảng edge case bắt buộc (`design-system-page.md:199-211`): chữ dài · empty · error · loading · nhiều item · ảnh thiếu (fallback) · disabled · RTL.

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
| Registry/CLI (`registry.md`, `cli.md`) | đọc toàn văn 277 + 291 dòng | hiểu + ghi rule vào skill; **chưa chạy `npx shadcn build/validate`** (chưa có registry.json thật) |
| Style layer (8 file `style-*.css`) | grep `.cn-button`, `.cn-button-size-*` | default 28→40px, radius 0→pill, text 12→14px |
| Demo style-layer (`demo.html`) | `getBoundingClientRect` trong browser | 3 khung đo được **28 / 36 / 40px**, bo 6/8/12, chữ 12/14/14 |
| Demo không tràn | 375 / 768 / 1280 | `scrollWidth == clientWidth` cả 3 mốc (sau khi thêm `min-width: 0`) |
| `mcp.md`, `migrate-radix-to-base`, `templates/`, 387 `.mdx` | chưa đọc | **chưa kiểm chứng** |

## Câu hỏi còn mở

- ~~Có nên port cả 8 style?~~ **Đã trả lời**: không port 8 style; giữ 1 bản neutral + `demo.html` chứng minh cùng markup ra 3 hình học. Port thật chỉ khi cần một brand cụ thể.
- ~~`registry.json` + CLI có đáng dựng?~~ **Đã trả lời**: chưa, ở mức 10 component / 1 consumer thì copy folder + README rẻ hơn. Ngưỡng đáng làm: **> 2 consumer hoặc > ~20 component**, hoặc khi cần phát cho người khác cài bằng `npx`.
- shadcn v4 chuyển sang **Base UI / UI SDK** (`bases/{base,radix,aria,ui-sdk}`) — `--base` đổi **API props**, không chỉ build option. Chưa đọc `skills/migrate-radix-to-base/*` (2.789 dòng) nên chưa biết chi phí chuyển thật.
- `design-system-page.md` đã cho outline 13 mục + cách pin state; **chưa dựng** `components/gallery.html`. Điều kiện để dựng: có ≥ 4 nhóm component (hiện có action, field, feedback, data-display → đủ).

## Quyết định cho từng ý

| Ý | Thành | Vị trí |
|---|---|---|
| Structure/skin + data-slot | skill + 4 component | `ui-component-library`; `components/neutral/{action/button,data-display/badge,feedback/alert,form/field}/` |
| Token 2 lớp + bảng map role | skill | `ui-component-library` §3 |
| Radius pin, type utility, focus | skill | `ui-component-library` §4–7 |
| Control heights đi cùng nhau | skill + CSS | `ui-component-library` §6 |
| **Style = hình học, theme = màu** | skill §10 + demo đo được | `ui-component-library` §10; `demo.html` + `preview.png` |
| **Registry + address scheme + GitHub SHA pin** | skill §11 | `ui-component-library` §11 |
| **Trang design system (13 mục, pin state)** | ghi note, chưa dựng | `learn/notes/2026-12-09-shadcn-ui/README.md` |
| `box-sizing` + truncate + grid `min-width:0` (lỗi tự gặp) | skill pitfalls | `ui-component-library` §Pitfalls |
| `migrate-radix-to-base`, `mcp.md`, `templates/`, docs `.mdx` | bỏ lần này | ghi "chưa đọc" |
