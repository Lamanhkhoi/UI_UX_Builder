# Layout references (looked at live, 1440px)

Use these as concrete anchors when proposing layouts for a recipe + social app. Screenshots are throwaway; re-capture when needed. A reference is a source of patterns, not a template — the user's own product taste wins (Green Bowl's chosen direction lives in `greenbowl-feature-work/references/ui-direction.md`).

## Cookpad VN (cookpad.com/vn) — closest domain match (Vietnamese recipe community)
- Shell: left nav ~270px (5 items, icon + label, plain white), content panel on a light grey page, top-right only 2 actions (Đăng nhập outline, "+ Viết món mới" filled orange). One brand colour, used only for primary action, active nav and links.
- Home: one big search box ("Tìm tên món hay nguyên liệu") is the hero; trending keywords as a 4-col photo grid with the label on the photo.
- Search results: list rows, photo left ~130px square, title 20px semibold, ingredients as a grey dot-separated line, time + servings icons, author avatar; bookmark icon top-right. Right rail: "Tìm kiếm tương tự" outline chips + "Sàng lọc: hiển thị công thức không có …" (exclude-ingredient filter = allergy filter pattern).
- Tabs "Mới nhất / Phổ biến" with underline; count next to heading "Đậu hũ (4.280)".
- No glass, no gradients, no ambient motion; photos carry the colour.
- Good for recipe LISTS; its text-left/photo-right row reads as "a news article" when applied to social posts.

## Bluesky (bsky.app) — feed pattern
- 3 columns: left nav ~230px, feed ~600px with vertical hairlines on both sides, right rail ~300px (search + one "Trending" box + footer links).
- Posts are NOT cards: separated by 1px rules; avatar 42px left, name bold + handle + time on one line, media inside the text column, action row (reply/repost/like counts left, bookmark/share/more right).
- Feed tabs at top (Discover / Feeds) with short underline.
- Minimal to the point of bare; a user used to Facebook may read it as unfinished.

## Facebook / X post card (social feed default users expect)
- Card per post: header (avatar 40–44, name, time · type, ⋯ menu) → text → media full-bleed to the card edges → stats line (reactions left, "N bình luận" right) → hairline → equal-width action bar (Thích · Bình luận · Chia sẻ) + save at the end.
- Mobile: cards go edge-to-edge (no side border/radius), action bar becomes icons only.

## Mastodon (mastodon.social/explore)
- Same 3-column idea; feed column is a single rounded panel; tabs Posts / Hashtags / News; ALT badge on images (accessibility visible in UI); footer links bottom of right rail.

## shadcn/ui dashboard example (ui.shadcn.com/examples/dashboard)
- Sidebar with section headings (Home / Documents), 4 KPI cards: label, big number, small trend pill (+12.5%), one-line explanation + sub-caption. Range segmented control "Last 3 months / 30 days / 7 days" on the chart card. Monochrome; colour only in charts.

## Not reachable without login
- Mealie demo (demo.mealie.io) redirects to /login.

## 3-column patterns from non-food sites (dev.to, Reddit, Threads, LinkedIn, Product Hunt, Medium)
- Left column = the viewer's personal shortcuts (dev.to, LinkedIn): my posts, saved, lists, small profile/progress widget — a natural filler for space freed by a collapsing sidebar.
- Side columns are visually lighter than the feed (flat panels, thin borders, 13–14px text; dev.to, Reddit) so the eye lands on the center column; depth (shadow, larger radius) only on feed cards.
- Header that hides on scroll down / returns on scroll up gives back ~68px of reading space.
- Skeleton cards while loading more (LinkedIn, Facebook) keep infinite scroll from jumping.
- Food/booking sites (Foody, Tripadvisor) are mostly single centered columns at 1920 — not useful as 3-column references.

## General takeaways
- One accent colour only for primary action, active nav, links; photos provide colour.
- Offer at least one direction that matches the platform users already know (Facebook-style cards for a social feed) next to the more minimal ones.
- Recipes: Cookpad list row + "exclude ingredient" filter maps directly onto an allergy toggle.
