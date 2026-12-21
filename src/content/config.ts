import { defineCollection, z } from 'astro:content';

// One Markdown file per article in src/content/articles/.
// The file is the single source: the site page, the RSS feed, llms.txt,
// the newsletter excerpt, the Substack copy and the social posts all read from it.
const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    // Meta description, 155 characters or fewer.
    description: z.string().max(155),
    // Short line under the title on the page.
    dek: z.string().optional(),
    // One sentence that stops the scroll. Used on the social image and the newsletter.
    hook: z.string(),
    // Two or three sentences for the newsletter and the RSS feed.
    excerpt: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    // Optional header photo in public/images (name.webp plus name-800.webp).
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    /** Only if the share picture crops badly: where to center it, 0 (top) to 1 (bottom). */
    imageFocus: z.number().min(0).max(1).optional(),
    // Every article links one service page and one other piece of writing.
    service: z.object({ href: z.string(), label: z.string() }),
    related: z.object({ href: z.string(), label: z.string() }),
    // Every article lives in exactly one of the three shelves on /articles/ (see src/lib/categories.ts).
    category: z.enum(['ai-and-the-church', 'theology', 'systems-and-leadership']),
    topics: z.array(z.string()).default([]),
    // Sources behind any number or research claim, for the Article schema.
    citations: z.array(z.object({ name: z.string(), url: z.string().url() })).default([]),
    // Drafts never build, so a file can sit in the repo until it is approved.
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
