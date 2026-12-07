# fonts/

Phiếu font đã dùng hoặc đã thử. **Chỉ commit file font có license mở** (OFL, Apache). Font mua hoặc "free for personal use" thì chỉ ghi phiếu + link; file để trong `fonts/<tên>/commercial/` (đã gitignore).

Phiếu mẫu: [`_TEMPLATE.md`](_TEMPLATE.md). Chuỗi thử tiếng Việt: **`Nguyễn Ỷ Ặ ữ ỹ — Đường Phố`**.

## Mục lục

| Font | Loại | Tiếng Việt | License | Hợp với | Dùng ở |
|---|---|---|---|---|---|
| [be-vietnam-pro](be-vietnam-pro/) | Sans, geometric-humanist | Có (thiết kế cho tiếng Việt) | OFL | Corporate, B2B, giáo dục | Portfolio Prisca, discovery kit PHTSO |
| [inter](inter/) | Sans, UI | Có | OFL | UI dày đặc, dashboard, file Figma | Editable SVG PHTSO |

## Cách cài trong dự án React/Vite

```bash
npm i @fontsource/be-vietnam-pro
```

```js
import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/600.css'
import '@fontsource/be-vietnam-pro/800.css'
```

Chỉ import các weight thật sự dùng. Mỗi weight × mỗi subset là một file tải về, nên import 9 weight là tải gấp 3 lần so với 3 weight.
