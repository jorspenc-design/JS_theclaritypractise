// Share picture for each article (1200x630), cut from the article's own header photo at build time.
// Texts, LinkedIn, and Facebook show this when someone shares the article. Nothing to do by hand.
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { getPublishedArticles } from '../../lib/articles';

export async function getStaticPaths() {
  const articles = await getPublishedArticles();
  return articles.filter((a) => a.data.image).map((a) => ({ params: { slug: a.slug }, props: { image: a.data.image, focus: a.data.imageFocus } }));
}

export const GET: APIRoute = async ({ props }) => {
  const file = `public${props.image}`;
  const { width = 1600, height = 900 } = await sharp(file).metadata();
  let photo = sharp(file);
  if (props.focus !== undefined || height > width) {
    // Tall photos: cut a band around the chosen point, or the middle.
    const band = Math.min(height, Math.round((width * 630) / 1200));
    const top = Math.max(0, Math.min(height - band, Math.round(height * (props.focus ?? 0.5) - band / 2)));
    photo = photo.extract({ left: 0, top, width, height: band });
  }
  const jpg = await photo
    .resize(1200, 630, { fit: 'cover', position: 'attention' })
    .jpeg({ quality: 84, mozjpeg: true })
    .toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
};
