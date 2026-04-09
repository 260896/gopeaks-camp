PROMPT (dán vào Figma Make AI)

Mục tiêu
Tạo trang Knowledge/Podcast + Classes cho giao diện dark-mode, premium, giống đúng bố cục và hành vi của ảnh tham khảo. Khi user click vào 1 class thumbnail thì sẽ mở modal chi tiết lớp (full-height modal) có tất cả các phần: video header, level tag, title, instructor tag, CTA lớn màu nổi, equipment tags, playlist, class plan (icon + phút + tên), body activity map + % bars, và scroll nội dung bên trong modal. Thiết kế phải prototype tương tác (click mở modal, close, keyboard nav, autoplay pause, video lightbox).

Tổng quan visual

Theme: dark mode, background dark slate (use near-black).

Primary accent: strong warm red (CTA) — dùng cho nút chính trong modal.

Secondary accents: brand blue (#3b62ff) cho highlights nhỏ nếu cần.

Card style: rounded 12px, soft shadow (y 8 blur 24, opacity 10%).

Typography: large bold headline, readable body. H1 ~36–48px, H2 ~28–32px, body 16px/24 line-height.

Spacing: use 8 / 16 / 24 / 32 scale.

Data & assets (you will provide)

Class video files or embed links (youtube/vimeo) + poster/thumb.

Instructor avatar images + names.

Playlist items (title + artist + small avatar).

Class plan items: icon (choose from provided set), duration (minutes), label.

Body activity map image or vector (front/back) and muscle % numbers.

Logos for any partners (if shown).

Required Components to output (names for Figma library)

Nav/CategoryPills

Media/VideoPlayerCard (large, rounded, poster, controls)

Sidebar/ClassListItem (thumbnail + title + meta)

Card/InfoTile (for bottom content blocks)

Modal/ClassDetailModal (full-height, scrollable content)

Controls/Button/Primary (red), Button/Secondary (ghost)

Badge/Level (Beginner/Intermediate/Advanced)

IconSet/ClassPlanIcons

Visual/BodyActivityMap (front/back with highlight layers)

Page layout rules (desktop)

Top: Heading + one-line lead.

Below: Horizontal category pills (scrollable row). Active pill = filled rounded rect with white border.

Main area: 2-column layout

Left (content) ~ 66% width: big VideoPlayerCard (rounded 12px) with in-player overlay controls and lower-left floating instructor chip (avatar + name + role).

Right (sidebar) ~ 34% width: vertical list of Classes (4–6 items) with small thumbnails and title lines, each clickable. “See more classes” link at bottom.

Under main area: section title + 2 info tiles (cards) horizontally (examples: partner content, virtual worlds).

VideoPlayerCard details

Poster aspect ratio ~16:9, rounded corners 12px.

Overlays: timecode top-left, duration; bottom-left instructor chip (circle avatar 40px + text).

Bottom-right: circular controls (mute/unmute, play/pause). Controls should be visible on hover and keyboard-focusable.

Autoplay disabled by default; clicking play will load embed and start. When modal opens, video inside modal autoplays (muted on auto open).

Sidebar ClassListItem details

Thumbnail 120x68 rounded 8px left, text right: title (bold), instructor name + category. Small chevron at far right.

Hover: background slight lift and right chevron animate 8px.

Interaction: click class → open ClassDetailModal (exact behavior)

Modal overlay: center modal, overlay color rgba(0,0,0,0.55). Modal width desktop 720px, height 92vh, positioned center top with rounded 10px, but image reference shows a tall narrow modal — replicate exactly: full-height right-aligned panel width 480–520px on desktop (match image). On mobile modal full-screen.

Modal entrance: fade overlay 220ms, modal slide down from top 300ms + scale from 0.98 to 1.

Modal close: top-right X. Escape key closes. Click outside closes.

Modal inner layout (top to bottom, same order as image):

Video header / poster (full width of modal top) with play overlay.

Level tag (tiny green pill) above title.

Title: large bold (e.g., “30 min Yoga Flow”).

Small metadata line: original aired date.

Instructor pill(s) row (avatar + name) and primary category tags.

Primary CTA big red full-width button: “Try 30 days free” or custom CTA.

Horizontal divider.

Equipment section: pills (Yoga Blanket, Block, Mat).

“Featuring music by” row + playlist preview (3 rows with small avatar + title). A “View more” collapsible to expand full playlist.

Class plan section: vertical list of items. Each item: icon circle left, minutes bold, label text. Spacing and subtle divider between items.

Body activity: front/back silhouettes with highlighted regions. Under it a vertical list of muscle groups with % bars (blue) and numeric percentage; match ordering and percentages exactly as image.

“More info” text paragraph at bottom.

Modal should be scrollable internally. Header (video + top metadata) sticky at top while scrolling content beneath.

Exact micro-interactions inside modal

Playlist: hover on item shows play icon and highlight. Click opens inline mini-player or starts embedded video.

Class plan icons: on hover show tooltip with short description.

Body activity map: hover a muscle area highlights corresponding percentage row and vice versa. This mutual hover highlight should be included in prototype notes.

CTA button ripple on click; keyboard focus ring visible.

Accessibility

Modal uses role=dialog and aria-modal=true. Title has aria-labelledby.

All buttons keyboard-focusable, visible focus state with 3px outline of accent color.

Provide aria-live updates for content changes (e.g., “Now showing: 30 min Yoga Flow”).

Responsive behavior

Tablet: two-column stacks to single column for narrow widths. Sidebar moves beneath video.

Mobile: category pills horizontal scroll, video card full width, class list vertical. Modal becomes full-screen sheet sliding up from bottom, with close X top-left. All content scrolls.

Prototype requirements for Figma Make

Produce interactive prototype with:

Click on any ClassListItem → opens Modal/ClassDetailModal exactly as described.

Modal internal scroll.

Hover states for playlist, class plan, body map interactions.

Keyboard left/right to navigate class list focus, Enter to open. Escape to close modal.

Export component variants for VideoPlayerCard (playing / paused / poster), ClassListItem (normal / hover / active), Modal (closed / open), CategoryPill (normal / active).

Styling tokens to export

color.bg: #0b0c0d (page bg)

color.card: #0f1113

color.text: #e6e7e8

color.muted: #9aa0a6

color.primary-cta: #e53935 (red)

radius.md: 12px

shadow.soft: 0 8px 24px rgba(0,0,0,0.45)

Deliverables from Figma Make AI

Desktop / tablet / mobile artboards for Knowledge page.

Component library with names above and tokens.

Interactive prototype where clicking a class opens the modal exactly like images. Include notes describing behavior for dev handoff.

Export CSS tokens and a short handoff readme listing data fields expected for each class object:

id, title, duration, level, date, instructor {name, avatar}, thumbnail, videoUrl, equipment[], playlist[], classPlan[{icon, minutes, label}], bodyActivity[{muscle, percent}], moreInfo text.

Final instruction line to Figma AI
Build the page and prototype to match the provided images exactly in layout and interaction. Use the supplied assets for thumbnails, posters, icons and muscle map. Ensure the modal content order, spacing, and micro-interactions match the screenshots.