// Shared YouTube helpers. Used at build time by the homepage (so crawlers see the
// videos in plain HTML) and at request time by the Netlify Functions in netlify/functions.
// No dependencies: the channel feed is simple Atom XML, so a few regexes read it.

export const CHANNEL_ID = 'UCTv5D1EvWOsla0ni9PEGCmg';
export const CHANNEL_URL = 'https://www.youtube.com/@JoshuaRossSpence_Official';
export const CHANNEL_VIDEOS_URL = `${CHANNEL_URL}/videos`;
export const SUBSCRIBE_URL = `${CHANNEL_URL}?sub_confirmation=1`;
export const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
// The channel's full-length uploads only. The channel feed above lists just the newest 15 uploads,
// so a long run of Shorts could push every full-length video out of it.
export const LONG_FORM_FEED_URL = `https://www.youtube.com/feeds/videos.xml?playlist_id=${CHANNEL_ID.replace(/^UC/, 'UULF')}`;

export interface Video {
  id: string;
  title: string;
  published: string; // ISO date
  url: string;
  thumbnail: string;
  description: string; // short snippet
}

const decode = (s: string) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&amp;/g, '&')
    .trim();

const pick = (xml: string, tag: string) => {
  const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  return m ? decode(m[1]) : '';
};

/** First paragraph of the description, cut at a word boundary. */
export function snippet(text: string, max = 220): string {
  const first = text.split(/\n\s*\n/)[0].replace(/\s+/g, ' ').trim();
  if (first.length <= max) return first;
  const cut = first.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.;:]$/, '') + '…';
}

// Site rule (Joshua, Dec 21, 2026): only full-length videos appear anywhere on the site, never Shorts.
// YouTube marks a Short by its link: /shorts/ID instead of /watch?v=ID.
export function parseFeed(xml: string, limit = 3): Video[] {
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
  return entries
    .map((e) => {
      const id = pick(e, 'yt:videoId');
      if (!/^[\w-]{6,20}$/.test(id)) return null;
      if (/<link[^>]+href="[^"]*\/shorts\//.test(e)) return null;
      return {
        id,
        title: pick(e, 'title'),
        published: pick(e, 'published'),
        url: `https://www.youtube.com/watch?v=${id}`,
        thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        description: snippet(pick(e, 'media:description')),
      } as Video;
    })
    .filter((v): v is Video => v !== null)
    .sort((a, b) => Date.parse(b.published) - Date.parse(a.published))
    .slice(0, limit);
}

async function readFeed(url: string, limit: number, timeoutMs: number): Promise<Video[]> {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
    if (!res.ok) return [];
    return parseFeed(await res.text(), limit);
  } catch {
    return [];
  }
}

/** Newest full-length videos. Never throws: returns [] on any failure. */
export async function fetchLatestVideos(limit = 3, timeoutMs = 5000): Promise<Video[]> {
  const longForm = await readFeed(LONG_FORM_FEED_URL, limit, timeoutMs);
  return longForm.length ? longForm : readFeed(FEED_URL, limit, timeoutMs);
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'America/New_York' });
}

/** Newest full-length video. Shorts carry hashtags in their titles, so they are skipped when a longer video exists. */
export function pickFeature(videos: Video[]): Video | undefined {
  return videos.find((v) => !/#\w/.test(v.title)) ?? videos[0];
}

/** Title without trailing hashtags. */
export const cleanTitle = (t: string) => t.replace(/\s*#[\w-]+/g, '').trim();
