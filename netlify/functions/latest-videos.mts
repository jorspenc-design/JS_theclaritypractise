import { fetchLatestVideos } from '../../src/lib/youtube.ts';

// Newest 3 videos from Joshua's YouTube channel as JSON, cached at the CDN for about an hour.
// On any failure it returns an empty list (cached briefly) so the page falls back quietly.
export default async () => {
  const videos = await fetchLatestVideos(3);
  const cache = videos.length
    ? 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400'
    : 'public, max-age=60, s-maxage=120';
  return Response.json(
    { videos },
    { headers: { 'Cache-Control': videos.length ? 'public, max-age=300' : 'public, max-age=60', 'Netlify-CDN-Cache-Control': cache } },
  );
};

export const config = { path: '/api/latest-videos' };
