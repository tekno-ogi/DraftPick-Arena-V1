# DraftPick Arena

Landing page untuk **Jasa Sewa Room Tournamen** — tampil modern, responsif (desktop & mobile), dengan section lengkap dan animasi AOS.

---

Author: Tekno Ogi (Muh. Nurkhalis)

---

## Fitur

- **Beranda (Hero)** — 2 versi: desktop (grid teks + gallery) & mobile (vertikal)
- **Tentang Kami** — deskripsi, visi & misi, nilai-nilai, timeline
- **Layanan** — 4 layanan dengan background parallax
- **Harga** — per match, per jam, per hari, per bulan (termasuk slot waktu); pricelist card + tombol Pesan Sekarang
- **Testimoni** — marquee screenshot chat (placeholder)
- **Kenapa Memilih Kami** — 4 alasan dengan parallax background
- **FAQ** — accordion 4 pertanyaan (2x2 desktop, 1 kolom mobile)
- **Kontak** — peta Google Maps, alamat, telepon/WA, jam operasional, website
- **Footer** — brand, navigasi, sosial media, copyright

Semua section (kecuali Hero) punya **2 versi layout** (desktop / mobile) dengan breakpoint **1024px**.

---

## Tech Stack

- **HTML5** — semantik, aksesibilitas
- **CSS3** — variabel (root), Flexbox, Grid, animasi, parallax, responsif
- **JavaScript** — animasi judul hero, menu mobile, tahun dinamis di footer
- **AOS** (Animate On Scroll) — animasi scroll
- **Font Awesome** — ikon
- **Google Fonts** — Rajdhani (heading), Inter (body)

---

## Struktur Project

```
DraftPick Arena V1/
├── index.html
├── asset/
│   ├── css/
│   │   ├── root.css      # variabel, reset, scrollbar
│   │   ├── nav.css       # brand bar, main nav, mobile nav
│   │   ├── responsif.css # breakpoint desktop/mobile per section
│   │   └── index.css     # hero, about, service, price, testimoni, choose, faq, contact, footer
│   ├── js/
│   │   ├── index.js      # animasi huruf hero
│   │   └── nav.js        # toggle menu mobile, resize
│   └── img/              # logo, hero, background section
├── LICENSE
├── README.md
└── .gitignore
```

---

## Cara Menjalankan

1. Clone atau download project.
2. Buka `index.html` di browser (double-click atau via live server).
3. Untuk development dengan live reload, bisa pakai ekstensi **Live Server** (VS Code) atau `npx serve .` di root project.

Tidak ada build step; murni HTML, CSS, dan JS.

---

## Lisensi

MIT License — lihat [LICENSE](LICENSE).  
Copyright (c) Tekno Ogi (Muh. Nurkhalis).
