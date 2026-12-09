# Portfolio — Muchlas Syahlanisyiam

Website portfolio pribadi untuk fullstack web developer. Dibangun dengan **Vue 3**, **TypeScript**, **Vite**, dan **Tailwind CSS v4**. Dark premium, bilingual (ID/EN), tanpa backend.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # produksi ke folder dist/
npm run preview  # cek hasil build
```

> Catatan: file `.npmrc` di komputer ini memakai `registry=http://registry.npmjs.org/`
> (http, bukan https) sehingga `npm install` gagal 404. Kalau kena masalah itu lagi:
> `npm config set registry https://registry.npmjs.org/`

## Yang ada di dalamnya

- Hero dengan kartu kode, badge status, dan chip teknologi
- Marquee teknologi
- Tentang + fakta singkat
- 4 kartu kapabilitas
- Keahlian per kategori
- 4 kartu proyek dengan detail yang bisa dibuka (accordion)
- Form kontak (membuka aplikasi email dengan pesan terisi, tanpa backend)
- Toggle bahasa ID/EN yang tersimpan di `localStorage`
- Scroll progress, scroll-spy navigasi, reveal-on-scroll, spotlight kartu
- Responsif, mendukung `prefers-reduced-motion`, ada skip link dan fokus yang jelas
- SEO dasar: meta description, Open Graph, JSON-LD `Person`, `robots.txt`

## Struktur

```
src/
├── App.vue                 # layout + background
├── i18n.ts                 # semua teks UI (ID & EN)
├── style.css               # token desain + komponen CSS
├── data/
│   ├── profile.ts          # DATA UTAMA: nama, email, sosial, proyek, skill
│   └── icons.ts            # set ikon SVG
├── components/
│   ├── SiteHeader.vue      HeroSection.vue      TechMarquee.vue
│   ├── AboutSection.vue    CapabilitiesSection.vue  SkillsSection.vue
│   ├── ProjectsSection.vue ProjectCard.vue      ContactSection.vue
│   └── SiteFooter.vue      AppIcon.vue
├── composables/            # clipboard, spotlight, scroll-spy, jam lokal
└── directives/reveal.ts    # animasi muncul saat di-scroll
```

## Wajib diganti sebelum publish

Semua ada di **`src/data/profile.ts`**:

- [ ] `email` → email asli
- [ ] `socials` → URL GitHub, LinkedIn, dan handle asli
- [ ] `resumeUrl` → link CV (opsional, belum dipakai di UI)
- [ ] `location` kalau bukan Depok
- [ ] `projects` → ganti/isi proyek, tahun, stack, dan highlight dengan pencapaian nyata
  (hasil, angka, atau dampak lebih meyakinkan daripada deskripsi fitur)
- [ ] `facts`, `capabilities`, `skillGroups` → sesuaikan dengan kemampuan asli

Teks naratif (headline, tentang, dsb.) ada di **`src/i18n.ts`** — ubah versi `id` dan `en` bersamaan.

Lalu di **`index.html`**:

- [ ] Ganti domain di JSON-LD (`https://muchlas.dev`) dan canonical kalau ada
- [ ] Pastikan `og:image` bisa diakses publik

## Deploy

**Vercel / Netlify** — import repo, build command `npm run build`, output `dist`.

**GitHub Pages** — karena situs satu halaman, cukup unggah isi `dist/`. Kalau deploy ke
`username.github.io/nama-repo`, tambahkan `base: '/nama-repo/'` di `vite.config.ts`.

## Lisensi

Bebas dipakai dan dimodifikasi untuk kebutuhan pribadi.
