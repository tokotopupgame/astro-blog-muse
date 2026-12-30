import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { GAMES, CATEGORIES } from './consts';

const gameSlugs = GAMES.map((game) => game.slug) as [string, ...string[]];
const categorySlugs = CATEGORIES.map((category) => category.slug) as [
  string,
  ...string[],
];

const blog = defineCollection({
  // Semua file .md/.mdx di src/content/blog menjadi artikel.
  // Nama file = slug URL, contoh: cara-topup-mobile-legends-diamond.md
  //   -> https://blog-tokotopupgame.pages.dev/cara-topup-mobile-legends-diamond/
  // File yang diawali garis bawah (_contoh.md) tidak dimuat.
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      // Game yang dibahas; 'umum' untuk artikel lintas game.
      // Daftar slug ada di src/consts.ts (GAMES).
      game: z.enum([...gameSlugs, 'umum']).default('umum'),
      // Jenis artikel: panduan, keamanan, perbandingan, promo, pembayaran.
      category: z.enum(categorySlugs).default('panduan'),
      tags: z.array(z.string()).default([]),
      // Artikel unggulan ditampilkan lebih dulu di beranda.
      featured: z.boolean().default(false),
      // Tanggal harga/promo di artikel terakhir dicek ke website sumber.
      // Wajib diisi untuk artikel promo dan perbandingan harga.
      lastCheckedDate: z.coerce.date().optional(),
      // true kalau artikel memuat tautan afiliasi; disclosure tampil otomatis.
      affiliate: z.boolean().default(false),
      author: z.string().default('Tim Toko Topup Game'),
      // Tanya-jawab di akhir artikel; otomatis jadi FAQ schema untuk SEO.
      faq: z
        .array(z.object({ question: z.string(), answer: z.string() }))
        .default([]),
      // draft: true -> artikel tidak diterbitkan saat build production,
      // tapi tetap bisa dilihat saat `npm run dev`.
      draft: z.boolean().default(false),
      // Gambar sampul opsional, relatif terhadap file artikel.
      // Contoh: cover: ./gambar-artikel.png
      cover: image().optional(),
      coverAlt: z.string().optional(),
    }),
});

export const collections = { blog };
