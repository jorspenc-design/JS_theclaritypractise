import { fetchLatestVideos, CHANNEL_VIDEOS_URL } from '../../src/lib/youtube.ts';

// One stable link for bios and emails: /watch/latest always sends people to the newest video.
// Resolved from the channel feed at request time, cached for a few minutes.
// If the feed can't be read, it sends people to the channel's videos page instead.
export default async () => {
  const [latest] = await fetchLatestVideos(1);
  return new Response(null, {
    status: 302,
    headers: {
      Location: latest?.url ?? CHANNEL_VIDEOS_URL,
      'Cache-Control': 'public, max-age=60',
      'Netlify-CDN-Cache-Control': latest ? 'public, s-maxage=300' : 'public, s-maxage=60',
    },
  });
};

export const config = { path: ['/watch/latest', '/watch/latest/'] };
