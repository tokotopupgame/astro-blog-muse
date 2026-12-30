# Blog Toko Topup Game

Blog [Astro](https://astro.build) untuk `blog-tokotopupgame.pages.dev`, blog
pendukung [Direktori Website Topup Game](https://tokotopupgame.github.io/database-muse/)
(135 website topup game yang bisa difilter per game, status, dan metode
pembayaran). Isinya panduan topup per game, keamanan, perbandingan status
website, promo, dan pembayaran. Hasilnya statis dan secara default tidak
mengirim JavaScript ke pengunjung.

## Fitur

- Artikel Markdown/MDX dengan validasi frontmatter (content collections)
- Taksonomi khusus topup: **game** (10 kategori yang sama dengan direktori)
  dan **kategori** artikel (panduan, keamanan, perbandingan, promo,
  pembayaran), di samping tag bebas
- URL artikel bersih: `blog-tokotopupgame.pages.dev/judul-artikel/`
- Halaman per game (`/game/`, `/game/mobile-legends/`, …), per kategori
  (`/kategori/`, `/kategori/panduan/`, …), daftar artikel + paginasi
  (`/artikel/`), dan halaman tag (`/tag/`)
- Artikel unggulan (`featured: true`) di beranda, artikel terkait berdasarkan
  game/kategori/tag, navigasi sebelum/sesudah, daftar isi otomatis
- FAQ per artikel yang otomatis menjadi FAQ schema (JSON-LD) untuk SEO
- Penanda tanggal harga/promo terakhir dicek (`lastCheckedDate`) dan
  disclosure tautan afiliasi (`affiliate: true`) yang tampil otomatis
- Draft: artikel `draft: true` tidak diterbitkan di production
- RSS (`/rss.xml`), sitemap (`/sitemap-index.xml`), `robots.txt`
- SEO: canonical, Open Graph, Twitter Card, JSON-LD `Blog`/`BlogPosting`/`FAQPage`
- Gambar sampul opsional dengan optimasi gambar Astro
- Halaman 404 dan halaman Tentang (termasuk penjelasan status website)
- Header keamanan + cache untuk Cloudflare Pages (`public/_headers`)
- CSS di-inline dan font di-preload untuk menjaga PageSpeed tetap tinggi

## Menjalankan secara lokal

Butuh Node.js **22.23.4+**.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # hasil build di folder dist/
npm run preview  # pratinjau hasil build
npm run check    # cek tipe TypeScript/Astro
```

## Menulis artikel baru

Buat file Markdown baru di `src/content/blog/`. **Nama file menjadi slug
URL**, jadi pakai huruf kecil dan tanda hubung, misalnya
`cara-topup-free-fire-diamond.md` → `/cara-topup-free-fire-diamond/`.

```markdown
---
title: 'Cara Topup Diamond Free Fire yang Aman'
description: 'Ringkasan 1–2 kalimat untuk daftar artikel dan SEO.'
pubDate: 2026-12-30
updatedDate: 2026-12-31 # opsional
game: 'free-fire' # slug game, atau 'umum' untuk artikel lintas game
category: 'panduan' # panduan | keamanan | perbandingan | promo | pembayaran
tags: ['free-fire', 'diamond']
featured: false # true = tampil di bagian "Mulai dari sini" beranda
lastCheckedDate: 2026-12-30 # wajib untuk artikel harga/promo
affiliate: false # true kalau ada tautan afiliasi (disclosure otomatis)
faq: # opsional, tampil di akhir artikel + jadi FAQ schema
  - question: 'Data apa yang dibutuhkan?'
    answer: 'Hanya ID pemain.'
draft: false # true = belum diterbitkan
# cover: ./gambar-sampul.png   # opsional, relatif terhadap file artikel
# coverAlt: 'Keterangan gambar' # opsional
---

Isi artikel dalam Markdown. Judul bagian pakai `##` dan `###` supaya
daftar isi otomatis terbentuk.
```

Slug game yang tersedia (sama dengan direktori): `mobile-legends`,
`free-fire`, `genshin-impact`, `valorant`, `pubg-mobile`,
`honkai-star-rail`, `roblox`, `steam-wallet`, `honor-of-kings`,
`call-of-duty-mobile`, dan `umum`.

Catatan:

- Slug yang sudah dipakai halaman bawaan tidak boleh dipakai artikel:
  `artikel`, `tag`, `game`, `kategori`, `tentang`, `rss.xml`, `404`.
- File yang diawali garis bawah (`_catatan.md`) tidak dimuat sebagai artikel.
- Contoh draft artikel promo ada di
  `src/content/blog/contoh-artikel-promo-draft.md`.

### Aturan isi artikel topup

- **Verified bukan jaminan aman.** Status Verified di direktori berarti data
  website sudah dicek terhadap situsnya sendiri. Jangan menulis klaim
  "pasti aman" atau "termurah" tanpa bukti.
- **Harga dan promo cepat berubah.** Artikel harga/promo wajib mengisi
  `lastCheckedDate` dan dicek langsung ke website sumbernya, bukan dari
  tangkapan layar atau media sosial.
- **Topup tidak butuh kata sandi.** Artikel panduan harus menegaskan hanya ID
  pemain (dan server/zone) yang dibutuhkan.
- **Tautan afiliasi ditandai** dengan `affiliate: true` supaya disclosure
  tampil otomatis.
- Tautkan ke [direktori](https://tokotopupgame.github.io/database-muse/)
  untuk perbandingan website, jangan menyalin daftar website ke artikel —
  data direktori yang jadi sumber kebenarannya.

## Deploy ke Cloudflare Pages

Domain blog: **https://blog-tokotopupgame.pages.dev/** (proyek Cloudflare
Pages `blog-tokotopupgame`, terhubung ke repo ini). Setiap push ke branch
`main` men-deploy ulang secara otomatis.

Pengaturan build di Cloudflare Pages:

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node.js version:** 22.23.4 (sudah diatur lewat `.node-version`)

Kalau nanti pindah ke domain custom, tambahkan domainnya di **Custom
domains** proyek Pages ini, lalu ganti URL di tiga tempat: `site` di
`astro.config.mjs`, `SITE_URL` di `src/consts.ts`, dan sitemap di
`public/robots.txt`.

## Mengubah konfigurasi

- Judul, deskripsi, domain, tautan direktori, daftar game, dan kategori:
  `src/consts.ts`
- Domain situs (canonical/sitemap/RSS): `site` di `astro.config.mjs`
- Skema frontmatter artikel: `src/content.config.ts`
- Tampilan: `src/styles/global.css`, `src/layouts/BaseLayout.astro`,
  dan komponen di `src/components/`

## Struktur proyek

```text
public/                 file statis (favicon, og-image, robots.txt, _headers)
src/
  components/           PostCard, TagList, CtaDirektori
  content/blog/         artikel Markdown/MDX
  layouts/              BaseLayout (header, footer, meta SEO)
  lib/posts.ts          helper artikel, game, kategori, tag, waktu baca
  pages/
    index.astro         beranda
    [...slug].astro     halaman artikel (/judul-artikel/)
    artikel/[...page].astro  arsip artikel dengan paginasi
    game/               daftar game dan artikel per game
    kategori/           daftar kategori dan artikel per kategori
    tag/                daftar tag dan artikel per tag
    tentang.astro       halaman tentang
    404.astro
    rss.xml.js          feed RSS
  styles/global.css
  consts.ts             konfigurasi situs, daftar game & kategori
  content.config.ts     skema content collection
astro.config.mjs
```
