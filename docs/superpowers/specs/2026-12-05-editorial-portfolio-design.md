# Editorial Portfolio Design Spec (Rev 2) — Nguyễn Minh Anh (JinozGX)

## Structure (4 Numbered Editorial Pages + Sticky Section Nav)
Locked Swiss Editorial Cobalt palette (`#FAFAFA`, `#F1F5F9`, `#111827`, `#4B5563`, `#0047AB`) and typography (`Barlow Condensed`, `Be Vietnam Pro`, `JetBrains Mono`).

1. **01 / Trang bìa & Giới thiệu (About Me)** (`#about`)
   - Cover hero (`PORTFOLIO` giant typography + cutout portrait + Cobalt dry-brush SVG + role & 2-3 sentence summary + primary CTAs).
   - Integrated **Kỹ năng & Công cụ cốt lõi** grid (5 core domains: AI & Computer Vision, Frontend & Interactive Web, Backend & Database, IoT & Embedded, UI/UX & Workflow).
2. **02 / Dự án tiêu biểu (Featured Case Studies)** (`#projects`)
   - Top 5 most relevant projects (`3–5` range): Sử Ký Số, EduViz AI, Hệ thống chiếu sáng thích nghi (Hackathon 2026), Hệ thống điểm danh khuôn mặt, NexusHR.
   - Each card presents all 5 Case Study pillars inline: **Tên dự án**, **Vai trò**, **Mục tiêu / Đề bài**, **Quy trình & Cách giải quyết**, **Thành phẩm & Kết quả** (plus inline dual-image tabs on EduViz AI & Hackathon 2026, category filter, and full-screen Lightbox).
3. **03 / Kinh nghiệm & Thành tựu (Experience & Achievements)** (`#experience`)
   - Giải Ba AI Discovery Hackathon 2026, Full-stack Developer at AI Smart Things Club, Science & Digital Transformation Exhibition at THCS Hùng Vương (05/09/2026), and Lac Hong University AI program + Cisco coursework.
4. **04 / Liên hệ (Contact)** (`#contact`)
   - Email: `nguyenminanhhh5178@gmail.com`
   - Phone: `0774929647`
   - GitHub: `https://github.com/JinozGX-god`
   - Location & Website (`anhnguyen07.id.vn`) + strong bottom CTA banner.

## Navigation
- Sticky top nav links directly to `#about`, `#projects`, `#experience`, `#contact`, highlights the active section on scroll via `IntersectionObserver`, and includes `[Tải CV]`.
- Optional quick section pager pills (`01`–`04`) to jump to any page section cleanly.
