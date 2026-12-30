// Konfigurasi situs. Ubah nilai di sini untuk mengganti judul, deskripsi,
// domain, dan tautan direktori di seluruh blog.

export const SITE_TITLE = 'Blog Toko Topup Game';
export const SITE_DESCRIPTION =
  'Panduan topup game yang aman dan hemat: cara topup per game, perbedaan website resmi, partner, dan verified, tips promo, pembayaran, dan cara menghindari penipuan.';
export const SITE_URL = 'https://blog-tokotopupgame.pages.dev';

/** Direktori website topup game — situs utama yang didukung blog ini. */
export const DIRECTORY_URL = 'https://tokotopupgame.github.io/database-muse/';
export const DIRECTORY_NAME = 'Direktori Website Topup Game';

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.svg`;
export const POSTS_PER_PAGE = 10;

/**
 * Kategori game yang sama dengan direktori, supaya artikel dan data
 * direktori selalu nyambung. `slug` dipakai di URL /game/<slug>/ dan
 * di frontmatter artikel (field `game`).
 */
export const GAMES = [
  { slug: 'mobile-legends', name: 'Mobile Legends', short: 'MLBB', currency: 'Diamond' },
  { slug: 'free-fire', name: 'Free Fire', short: 'FF', currency: 'Diamond' },
  { slug: 'genshin-impact', name: 'Genshin Impact', short: 'Genshin', currency: 'Genesis Crystal' },
  { slug: 'valorant', name: 'Valorant', short: 'Valorant', currency: 'Valorant Points' },
  { slug: 'pubg-mobile', name: 'PUBG Mobile', short: 'PUBG M', currency: 'UC' },
  { slug: 'honkai-star-rail', name: 'Honkai: Star Rail', short: 'HSR', currency: 'Oneiric Shard' },
  { slug: 'roblox', name: 'Roblox', short: 'Roblox', currency: 'Robux' },
  { slug: 'steam-wallet', name: 'Steam Wallet', short: 'Steam', currency: 'Steam Wallet Code' },
  { slug: 'honor-of-kings', name: 'Honor of Kings', short: 'HoK', currency: 'Token' },
  { slug: 'call-of-duty-mobile', name: 'Call of Duty Mobile', short: 'CODM', currency: 'CP' },
] as const;

export type GameSlug = (typeof GAMES)[number]['slug'];

/** Jenis artikel. `slug` dipakai di URL /kategori/<slug>/ dan frontmatter. */
export const CATEGORIES = [
  {
    slug: 'panduan',
    name: 'Panduan Topup',
    description: 'Langkah demi langkah topup tiap game, dari isi ID sampai item masuk.',
  },
  {
    slug: 'keamanan',
    name: 'Keamanan',
    description: 'Cara mengenali website topup yang aman dan menghindari penipuan.',
  },
  {
    slug: 'perbandingan',
    name: 'Perbandingan',
    description: 'Beda website resmi, partner, verified, dan perbandingan antarwebsite.',
  },
  {
    slug: 'promo',
    name: 'Promo & Event',
    description: 'Promo, event topup, dan cara memanfaatkannya sebelum berakhir.',
  },
  {
    slug: 'pembayaran',
    name: 'Pembayaran',
    description: 'QRIS, e-wallet, transfer bank, pulsa, dan metode bayar lainnya.',
  },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]['slug'];
