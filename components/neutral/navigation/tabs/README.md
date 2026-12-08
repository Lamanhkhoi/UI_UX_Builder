# tabs

Dải tab theo đúng ARIA tabs pattern, tự viết.

| | |
|---|---|
| Style | `neutral` (`colors/neutral-ink/tokens.css`, light + dark) |
| Loại | navigation |
| Dùng ở | **chưa dùng (bài học)** |
| Nguồn | API từ shadcn/ui `bases/base/ui/tabs.tsx` (MIT, commit `c666d3c`) — **tự viết lại** |
| File | `demo.html` · `Component.jsx` · `styles.css` · `README.md` · `preview.png` |

## API

```jsx
<Tabs defaultValue="all" variant="default">   {/* default (segmented) | line */}
  <TabsList aria-label="Lọc công thức">
    <TabsTrigger value="all">Tất cả</TabsTrigger>
    <TabsTrigger value="mine">Của tôi</TabsTrigger>
    <TabsTrigger value="org" disabled>Nhóm (sắp có)</TabsTrigger>
  </TabsList>
  <TabsPanel value="all">…</TabsPanel>
  <TabsPanel value="mine">…</TabsPanel>
</Tabs>
```

## Hành vi đã kiểm

| Kiểm | Kết quả đo |
|---|---|
| Roving tabindex lúc đầu | `[0, -1, -1, -1]` (chỉ tab đang chọn vào tab order) |
| `ArrowRight` | chọn tab kế, `aria-selected=true`, tabIndex `[-1, 0, -1, -1]`, panel cũ `hidden` |
| `End` / `Home` | nhảy tab cuối / đầu |
| `ArrowRight` ở tab cuối | quay vòng về tab đầu |
| `Tab` từ tab đang chọn | **1 lần** là ra tới `tabpanel` (không phải bấm N lần) |
| `aria-controls` ↔ `aria-labelledby` | trỏ đúng panel/tab của nhau |
| 375px, 5 tab | dải tab `scrollWidth 452 / clientWidth 278` → cuộn trong dải; **trang không tràn** (`overflow 0`) |

## Pitfalls

1. **`tabIndex=0` trên mọi tab** là lỗi phổ biến nhất. Hệ quả: người dùng bàn phím phải bấm Tab 5 lần để đi qua dải 5 tab, và mỗi lần Tab đều đổi tab đang chọn. Roving tabindex sửa cả hai.
2. **Không đổi `border-width` khi tab được chọn.** Nếu tab thường 0px và tab chọn 2px, cả dải nhảy 2px mỗi lần bấm. Fix: `box-shadow: inset 0 -2px 0 transparent` → đổi màu, không đổi kích thước.
3. **Không có `flex: none` trên tab** → khi nhiều tab, chữ bị ép và tab co lại không đều, nhãn xuống dòng. Tab phải giữ nguyên bề rộng, để `overflow-x: auto` lo phần thiếu chỗ.
4. **Panel cần `tabIndex=0`** khi nội dung dài có thể cuộn: nếu không, người dùng bàn phím không cuộn được panel (Chrome chỉ cho cuộn vùng có focus).
5. **"Automatic activation"** (mũi tên chọn luôn) phù hợp khi panel nhẹ; nếu panel nặng (tải dữ liệu qua mạng), nên manual activation (mũi tên chỉ di chuyển focus, Enter mới chọn) — nếu không mỗi lần bấm mũi tên lại bắn một request.
6. RTL: chiều mũi tên phải đảo. Đọc `getComputedStyle(list).direction`, đừng đọc `dir` của cha (kế thừa có thể khác).

## Tabs vs nav

Tab **đổi nội dung trong cùng ngữ cảnh** (nguyên liệu / cách nấu). Nếu mỗi mục là một trang khác (URL khác, back button phải quay lại được), dùng link + `aria-current="page"`, không dùng tabs — tabs không thay đổi URL và không vào history.
