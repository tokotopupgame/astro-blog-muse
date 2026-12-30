import { getCollection, type CollectionEntry } from 'astro:content';
import { GAMES, CATEGORIES } from '../consts';

export type Post = CollectionEntry<'blog'>;

/** Semua artikel terbit, terbaru dulu. Draft hanya tampil saat dev. */
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) =>
    import.meta.env.PROD ? !data.draft : true,
  );
  return posts.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
}

/** "Mobile Legends" -> "mobile-legends" untuk URL /tag/mobile-legends/ */
export function slugifyTag(tag: string): string {
  return tag
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');
}

export interface TagInfo {
  /** Nama tag seperti ditulis di frontmatter, mis. "Mobile Legends" */
  name: string;
  slug: string;
  count: number;
}

export function getAllTags(posts: Post[]): TagInfo[] {
  const map = new Map<string, TagInfo>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      const slug = slugifyTag(tag);
      const existing = map.get(slug);
      if (existing) existing.count += 1;
      else map.set(slug, { name: tag, slug, count: 1 });
    }
  }
  return [...map.values()].sort((a, b) => b.count - a.count);
}

export function getPostsByTag(posts: Post[], tagSlug: string): Post[] {
  return posts.filter((post) =>
    post.data.tags.some((tag) => slugifyTag(tag) === tagSlug),
  );
}

/** Info game dari slug frontmatter; undefined untuk 'umum'. */
export function getGame(slug: string) {
  return GAMES.find((game) => game.slug === slug);
}

/** Info kategori dari slug frontmatter. */
export function getCategory(slug: string) {
  return CATEGORIES.find((category) => category.slug === slug);
}

export function getPostsByGame(posts: Post[], gameSlug: string): Post[] {
  return posts.filter((post) => post.data.game === gameSlug);
}

export function getPostsByCategory(
  posts: Post[],
  categorySlug: string,
): Post[] {
  return posts.filter((post) => post.data.category === categorySlug);
}

/**
 * Artikel terkait: game yang sama paling berbobot, lalu kategori,
 * lalu tag yang sama.
 */
export function getRelatedPosts(post: Post, posts: Post[], limit = 3): Post[] {
  const ownTags = new Set(post.data.tags.map(slugifyTag));
  return posts
    .filter((other) => other.id !== post.id)
    .map((other) => {
      let score = 0;
      if (post.data.game !== 'umum' && other.data.game === post.data.game)
        score += 3;
      if (other.data.category === post.data.category) score += 2;
      score += other.data.tags.filter((tag) =>
        ownTags.has(slugifyTag(tag)),
      ).length;
      return { other, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ other }) => other);
}

/** Perkiraan waktu baca dalam menit (200 kata/menit). */
export function readingTime(post: Post): number {
  const words = (post.body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(date);
}
