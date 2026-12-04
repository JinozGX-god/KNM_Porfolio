# Nguyễn Minh Anh (Jinoz) — Editorial Portfolio

Portfolio cá nhân phong cách **Swiss Magazine Editorial** (tông Xanh Cobalt `#0047AB`) dành cho **Nguyễn Minh Anh (Jinoz)** — Sinh viên năm 2 ngành Trí tuệ nhân tạo tại Trường Đại học Lạc Hồng, Full-stack & Frontend Developer tại AI Smart Things Club.

## Cấu trúc dự án
- `index.html`, `styles.css`, `script.js` — Trang portfolio thuần HTML5/CSS3/ES6+ gồm 4 phần (`01. Giới thiệu`, `02. Dự án`, `03. Kinh nghiệm`, `04. Liên hệ`) + Modal Case Study.
- `assets/` — Ảnh chân dung tách nền (`portrait-hero.png`), ảnh dự án và sự kiện thực tế.
- `google-sites-embed.html` — File gộp CSS/JS sẵn sàng để nhúng vào Google Sites (`Full page embed`).
- `build-embed.ps1` — Script PowerShell tạo lại `google-sites-embed.html` với `BaseUrl` tùy chỉnh.

## Xuất bản GitHub Pages & Nhúng Google Sites
1. Bật **Settings → Pages → Branch `main` (`/ (root)`)** trên repository này để xuất bản tại `https://jinozgx-god.github.io/KNM_Porfolio/`.
2. Trên **Google Sites**, chọn **Chèn → Nhúng → Theo URL** và dán `https://jinozgx-god.github.io/KNM_Porfolio/` (hoặc dùng **Mã nhúng** với nội dung file `google-sites-embed.html`).
