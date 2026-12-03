import { getCollection } from 'astro:content';

// Published articles, newest first. Drafts and future-dated articles are left out,
// so an approved article can be merged early and go live on its date at the next build.
export async function getPublishedArticles() {
  // PREVIEW_FUTURE=1 npm run build shows future-dated articles for a local check only.
  const now = process.env.PREVIEW_FUTURE ? new Date('2100-01-01') : new Date();
  const all = await getCollection('articles', ({ data }) => !data.draft && data.pubDate <= now);
  return all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function formatDate(d: Date) {
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
