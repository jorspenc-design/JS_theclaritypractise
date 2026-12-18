import rss from '@astrojs/rss';
import { getPublishedArticles } from '../lib/articles';
import { categoryFor } from '../lib/categories';

// The feed carries the excerpt and the link, so readers come to the site for the full piece.
// Kit and Substack can both read this feed.
export async function GET(context) {
  const articles = await getPublishedArticles();
  return rss({
    title: 'Joshua Spence · The Clarity Practice',
    description: 'Practical writing for pastors and ministry leaders on AI, church systems, and keeping the work human.',
    site: context.site,
    items: articles.map((a) => ({
      title: a.data.title,
      pubDate: a.data.pubDate,
      description: a.data.excerpt,
      link: `/articles/${a.slug}/`,
      categories: [categoryFor(a.data.category).label, ...a.data.topics],
      author: 'joshua@joshuaspence.org (Joshua Spence)',
    })),
    customData: '<language>en-us</language>',
  });
}
