// The three shelves on /articles/. Every article sets `category` to one of these slugs.
// Change a label or blurb here and the index, the category pages and the article pages all follow.
export const categories = [
  {
    slug: 'ai-and-the-church',
    label: 'AI and the church',
    blurb: 'Where to start, what to ignore, and how a small staff can use AI without losing the plot.',
    // Blurred on purpose so the photo sits behind the words (public/images/CREDITS.md).
    image: '/images/category-ai.webp',
  },
  {
    slug: 'theology',
    label: 'Theology',
    blurb: 'Being made in God’s image, being known by him, and the message that does not change with the tools.',
    image: '/images/category-theology.webp',
  },
  {
    slug: 'systems-and-leadership',
    label: 'Systems and leadership',
    blurb: 'The rhythms, habits and quiet systems that keep a ministry steady and its leaders human.',
    image: '/images/category-systems.webp',
  },
] as const;

export type CategorySlug = (typeof categories)[number]['slug'];

export function categoryFor(slug: string) {
  return categories.find((c) => c.slug === slug)!;
}
