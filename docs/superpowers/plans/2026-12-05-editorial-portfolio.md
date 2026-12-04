# Editorial Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a complete Swiss Magazine Editorial Portfolio for Nguyễn Minh Anh (JinozGX) using Vanilla HTML5, CSS3, ES6+ JS, real image assets, and a Google Sites embed bundle.

**Architecture:** Static multi-file web app (`index.html`, `styles.css`, `script.js`, `assets/`) plus a PowerShell bundler (`build-embed.ps1`) generating `google-sites-embed.html`. Interactive features (category filter, card dual-image switcher, Case Study Lightbox modal, CV fallback) are driven by declarative `data-*` attributes and clean ES6 state in `script.js`.

**Tech Stack:** HTML5, CSS3 (Grid, Flexbox, CSS Variables, Clamp typography), Vanilla ES6+, Inline SVG, Python (Pillow/OpenCV/NumPy for asset cutout), PowerShell 5.1 (embed bundler).

**Spec:** `docs/superpowers/specs/2026-12-05-editorial-portfolio-design.md`

---

### Task 1: Prepare `assets/` & Extract True Transparent `portrait-hero.png`
- Move the 9 JPG/PNG project & event images from project root into `assets/`.
- Convert `portrait-hero.png.png` (1792×2400 baked checkerboard) into true-alpha `assets/portrait-hero.png` (resized to ~1100px wide for crisp retina rendering & fast load, removing bottom-right Gemini watermark artifact if in background).
- Verify visually via `read_file` on `assets/portrait-hero.png` and confirm all 10 files exist in `assets/`.

### Task 2: Build Semantic `index.html` (Header + 7 Sections + Modals)
- Sticky minimal nav (`JINOZGX.`, `About`, `Experience`, `Projects`, `Contact`, `[Tải CV]`).
- Section 1 Hero (`PORTFOLIO` giant display behind cutout `assets/portrait-hero.png` + Cobalt dry-brush SVG + metadata + bottom-right intro & CTAs).
- Section 2 About Me (7/5 asymmetric grid, LHU AI major, AI Smart Things Club, 3 core values, framed portrait with `#F1F5F9` offset & dry-brush SVG).
- Section 3 Education & Awards (5/7 grid, clickable `award-hackathon-2026.jpg` card + Hackathon 2026 & LHU 2025–Present milestones).
- Section 4 Personal Skills (`PERSONAL SKILLS`, 2×2 editorial grid with large faded `01`–`04`, zero percentage bars).
- Section 5 Work Experience & Community (2 parallel columns with `project-face-attendance.jpg` & `event-thcs-hungvuong.jpg`, dry-brush SVGs, giant `EXPERIENCE` wordmark anchored below).
- Section 6 Project Portfolio (`PROJECT PORTFOLIO`, filter buttons `Tất cả`, `AI & IoT`, `EdTech & Web`, `Dashboard & 3D`, 6 asymmetric editorial cards `01`–`06`, inline dual-image tabs on `02 / EduViz AI` and `04 / Chiếu sáng thích nghi`).
- Section 7 Contact Me (`CONTACT ME` cobalt headline, overlapping `assets/portrait-hero.png`, 2×2 contact grid, minimal footer `© 2026 Nguyễn Minh Anh (JinozGX)`).
- Case Study Lightbox Modal (supports single & dual-image switching, keyboard navigation, tech tags, external/detail view) + CV summary modal fallback.

### Task 3: Craft `styles.css` (Swiss Editorial Grid, Cobalt Tokens, Responsive 1440px → 375px)
- Lock exact `:root` palette (`#FAFAFA`, `#F1F5F9`, `#111827`, `#4B5563`, `#0047AB`).
- Implement Google Fonts scale (`Barlow Condensed`, `Be Vietnam Pro`, `JetBrains Mono`).
- Style asymmetric editorial grids, dry-brush SVG layer positioning, crisp hairline rules, dual-image tab switcher, modal dialog, mobile drawer/nav wrap, and `overflow-x: hidden`.

### Task 4: Implement `script.js` (Filter, Dual-Image Tabs, Lightbox Modal, Smooth Scroll, CV Handler)
- Category filter with smooth state updates and `aria-pressed`.
- Card-level dual-image tab switching (preventing unintended modal open when clicking tab pills, updating active image + caption).
- Modal Lightbox opening from project cards, award photo, or experience photos, with multi-image tab/arrow switching, Esc/backdrop close, and focus restoration.
- `ASSET_BASE_URL` rewriting support for Google Sites embed mode + CV availability check/fallback modal.

### Task 5: Create `build-embed.ps1` & Generate `google-sites-embed.html`
- PowerShell script that reads `index.html`, `styles.css`, `script.js`, inlines CSS and JS cleanly, supports `-BaseUrl` (defaulting to `https://anhnguyen07.id.vn` or configurable placeholder clearly documented), and writes `google-sites-embed.html`.
- Run script and verify `google-sites-embed.html` has no leftover `<link rel="stylesheet">` or external `script.js` references.

### Task 6: Verification (Node/Python Static Check + Real Browser Visual & Responsive Check)
- Serve the site over `http://localhost` and verify in a real browser (using Playwright or browser subagent) at Desktop `1440px` and Mobile `375px`:
  - Zero console errors, zero broken images (all 10 images `complete && naturalWidth > 0`).
  - Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`) at both `1440px` and `375px`.
  - Filter buttons filter cards accurately; EduViz & Hackathon card image tabs switch images; clicking card opens Modal with matching content & dual-image switch.
