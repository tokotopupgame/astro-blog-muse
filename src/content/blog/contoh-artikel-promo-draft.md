---
title: 'Contoh Artikel Promo (Draft — Belum Diterbitkan)'
description: 'Template artikel promo topup. Salin file ini, ganti isinya, isi tanggal terakhir dicek, lalu ubah draft menjadi false untuk menerbitkan.'
pubDate: 2026-12-30
game: 'mobile-legends'
category: 'promo'
tags: ['promo', 'contoh']
lastCheckedDate: 2026-12-30
affiliate: false
draft: true
faq:
  - question: 'Sampai kapan promo ini berlaku?'
    answer: 'Tulis tanggal berakhirnya promo di sini, persis seperti diumumkan website penyelenggara.'
---

Ini template artikel promo. Selama `draft: true`, artikel ini tidak
diterbitkan saat build production dan tidak muncul di daftar artikel, halaman
game/kategori/tag, RSS, maupun sitemap. Saat `npm run dev`, artikel ini tetap
bisa dibuka untuk pratinjau.

## Cara memakai template ini

1. Salin file ini dengan nama baru yang menjadi slug URL, misalnya
   `promo-topup-diamond-mobile-legends-desember-2026.md`.
2. Ganti `title`, `description`, `game`, dan `tags` di frontmatter.
3. Isi `lastCheckedDate` dengan tanggal kamu mengecek harga/promo ke website
   sumbernya. Tanggal ini tampil di akhir artikel.
4. Kalau artikel memuat tautan afiliasi, set `affiliate: true` — disclosure
   akan tampil otomatis.
5. Tulis isi promo: website penyelenggara, syaratnya, nominal yang termasuk
   promo, metode pembayaran yang berlaku, dan tanggal berakhir.
6. Ubah `draft: true` menjadi `draft: false`, lalu push.

## Yang wajib dicek sebelum menerbitkan artikel promo

- Harga dan syarat promo dicek langsung di website penyelenggara, bukan dari
  tangkapan layar atau unggahan media sosial.
- Tanggal mulai dan berakhir promo tertulis jelas.
- Tidak ada klaim "pasti aman" atau "termurah" tanpa bukti perbandingan.
- Tautan ke website topup mengarah ke domain yang benar, sama dengan yang
  tercatat di direktori.
