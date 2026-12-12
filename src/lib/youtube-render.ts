// HTML for the YouTube pieces on the homepage. The same functions run at build time
// (so the markup is in the static HTML for crawlers and no-JS visitors) and in the
// browser (to refresh from /api/latest-videos), so the two never drift apart.
import { CHANNEL_URL, CHANNEL_VIDEOS_URL, SUBSCRIBE_URL, formatDate, type Video } from './youtube';

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const playDot = (size: string) =>
  `<span class="absolute bottom-3 left-3 inline-flex ${size} items-center justify-center rounded-full bg-pine text-ivory" aria-hidden="true">` +
  `<svg viewBox="0 0 24 24" class="h-[45%] w-[45%] translate-x-[1px]" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg></span>`;

const thumb = (v: Video, eager = false) =>
  `<img src="${esc(v.thumbnail)}" alt="${esc(v.title)}" width="480" height="360" ${eager ? '' : 'loading="lazy" '}decoding="async" class="absolute inset-0 h-full w-full object-cover" />`;

/* ---------- Hero card: "Latest on YouTube" ---------- */
export function heroCardInner(videos: Video[]): string {
  const v = videos[0];
  const eyebrow = `<p class="font-sans font-medium text-[13px] tracking-[0.12em] uppercase text-brass-ink">Latest on YouTube</p>`;
  if (!v) {
    return (
      eyebrow +
      `<a href="${CHANNEL_VIDEOS_URL}" class="group relative mt-3 block aspect-video overflow-hidden border border-stone bg-ivory" aria-label="Watch on YouTube">` +
      playDot('h-11 w-11') +
      `</a>` +
      `<p class="mt-4 font-serif font-semibold text-[22px] leading-snug text-pine"><a href="${CHANNEL_VIDEOS_URL}" class="underline decoration-brass/60 decoration-[1.5px] underline-offset-4 hover:decoration-pine">Watch on YouTube</a></p>` +
      `<p class="mt-4 flex flex-wrap gap-x-5 gap-y-2"><a href="${SUBSCRIBE_URL}" class="btn-ghost">Subscribe on YouTube</a></p>`
    );
  }
  const date = formatDate(v.published);
  return (
    eyebrow +
    `<a href="${esc(v.url)}" class="relative mt-3 block aspect-video overflow-hidden bg-stone/40">` +
    thumb(v, true) +
    playDot('h-11 w-11') +
    `</a>` +
    `<p class="mt-4 font-serif font-semibold text-[22px] leading-snug text-pine">${esc(v.title)}</p>` +
    (date ? `<p class="mt-2 text-[14px] text-warm-grey"><time datetime="${esc(v.published)}">${date}</time></p>` : '') +
    `<p class="mt-4 flex flex-wrap gap-x-5 gap-y-2">` +
    `<a href="/watch/latest" class="btn-ghost">Watch now</a>` +
    `<a href="${SUBSCRIBE_URL}" class="btn-ghost">Subscribe on YouTube</a>` +
    `</p>`
  );
}

/* ---------- Section: newest video as a click-to-play facade ---------- */
export function watchMainInner(videos: Video[]): string {
  const v = videos[0];
  if (!v) {
    return `<p class="font-serif text-2xl md:text-3xl text-ivory"><a href="${CHANNEL_VIDEOS_URL}" class="underline decoration-brass decoration-[1.5px] underline-offset-[6px] hover:decoration-ivory">Watch on YouTube</a></p>`;
  }
  const date = formatDate(v.published);
  return (
    `<div class="relative aspect-video overflow-hidden bg-pine" data-yt-frame>` +
    `<button type="button" class="group absolute inset-0 h-full w-full cursor-pointer" data-yt-play="${esc(v.id)}" data-yt-title="${esc(v.title)}" aria-label="Play video: ${esc(v.title)}">` +
    thumb(v) +
    `<span class="absolute bottom-4 left-4 inline-flex h-16 w-16 md:h-[72px] md:w-[72px] items-center justify-center rounded-full bg-pine text-ivory transition-transform duration-200 group-hover:scale-105" aria-hidden="true">` +
    `<svg viewBox="0 0 24 24" class="h-7 w-7 translate-x-[2px]" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg></span>` +
    `</button></div>` +
    `<p class="mt-6 text-[14px] text-[#EFE7D8]">Latest${date ? ` · <time datetime="${esc(v.published)}">${date}</time>` : ''}</p>` +
    `<h3 class="mt-2 font-serif font-semibold text-2xl md:text-[1.9rem] leading-snug text-ivory">` +
    `<a href="${esc(v.url)}" class="underline decoration-brass/70 decoration-[1.5px] underline-offset-[6px] hover:decoration-ivory">${esc(v.title)}</a></h3>` +
    (v.description ? `<p class="mt-4 text-[17px] leading-relaxed text-[#EFE7D8]">${esc(v.description)}</p>` : '')
  );
}

/* ---------- Section: the earlier videos as rows ---------- */
export function watchRowsInner(videos: Video[]): string {
  return videos
    .slice(1, 3)
    .map((v) => {
      const date = formatDate(v.published);
      return (
        `<li><a href="${esc(v.url)}" class="group flex items-start gap-4">` +
        `<span class="relative block aspect-video w-[120px] sm:w-[160px] shrink-0 overflow-hidden bg-pine">${thumb(v)}</span>` +
        `<span class="min-w-0"><span class="block font-serif font-semibold text-lg leading-snug text-ivory underline decoration-brass/70 decoration-[1.5px] underline-offset-4 group-hover:decoration-ivory">${esc(v.title)}</span>` +
        (date ? `<span class="mt-1 block text-[14px] text-[#EFE7D8]">${date}</span>` : '') +
        `</span></a></li>`
      );
    })
    .join('');
}

export { CHANNEL_URL, CHANNEL_VIDEOS_URL, SUBSCRIBE_URL };
