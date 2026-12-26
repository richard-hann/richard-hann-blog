import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** File names are "2026-12-09-some-title.md"; the address uses "some-title". */
export const postSlug = (post: Post) => post.id.replace(/^\d{4}-\d{2}-\d{2}-/, '');
export const postUrl = (post: Post) => `/posts/${postSlug(post)}/`;

export const topicSlug = (topic: string) => topic.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const topicUrl = (topic: string) => `/topics/${topicSlug(topic)}/`;

/** All posts, newest first. */
export async function allPosts(): Promise<Post[]> {
  const posts = await getCollection('posts');
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || b.data.plate - a.data.plate);
}

/** Topics with their post counts, largest first. */
export function topicCounts(posts: Post[]): { topic: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of posts) for (const topic of post.data.topics) counts.set(topic, (counts.get(topic) ?? 0) + 1);
  return [...counts].map(([topic, count]) => ({ topic, count })).sort((a, b) => b.count - a.count || a.topic.localeCompare(b.topic));
}

const longDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const shortDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const dayMonth = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });

export const formatLong = (d: Date) => longDate.format(d);
/** "9 Dec 2026". September is cut to three letters like the other months. */
export const formatShort = (d: Date) => shortDate.format(d).replace('Sept', 'Sep');
export const formatDayMonth = (d: Date) => dayMonth.format(d);
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
