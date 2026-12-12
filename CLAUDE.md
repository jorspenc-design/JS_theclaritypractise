# TCP_ClarityPractice — Claude Code context

Site for **theclaritypractice.com** — Joshua Spence's professional consulting arm.
Converts visitors (senior/executive pastors, nonprofit EDs) into free Clarity Calls,
then into paid engagements.

## Stack

- **Astro 4** (App Router) — static site with zero client JS by default
- **Tailwind CSS** via `@astrojs/tailwind`
- **Fonts**: Fraunces (serif headlines) + Inter (sans body) — Google Fonts
- **Calendar**: Calendly inline embed on `/book` page
- **Deploy target**: Netlify or Vercel

## Running locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
npm run preview    # serve the built dist/
```

## Brand

The site follows the Joshua Spence Visual Identity Guide (v3.2). Light mode for this site.

- **Logo:** the keystone arch. Use `src/components/Logo.astro` (arch + "Joshua Spence" wordmark)
  or `ArchMark.astro` (mark alone). Never redraw the arch, recolor the keystone (always brass),
  or put the arch in the same lockup as "The Clarity Practice" sub-mark.
- **Type:** Fraunces Semibold for headlines, Fraunces Italic for accent phrases (`.accent`),
  Inter for body. Body text is 17px minimum.
- **Copy:** follow the joshua-standards voice rules. No reflexive em dashes, no
  "this isn't X, it's Y", no tidy triplets.

## Design tokens

Deep Slate (#2B4C6F) and all blue are retired as of v3.2. The `slate` class names remain but now hold Night Pine.

Defined in `tailwind.config.mjs` and mirrored as CSS variables in `src/styles/global.css`.

| Token        | Value     | Purpose                                         |
|--------------|-----------|-------------------------------------------------|
| `slate` / `pine` | #101915 | Night Pine: headlines, primary buttons, links, the arch |
| `slate-deep` / `pine-deep` | #2F4A3A | Deep Pine: hover, second dark band (two dark bands never touch) |
| `charcoal`/`ink` | #2B2B2B | Body text                                     |
| `ivory`      | #F7F3ED   | Default background (never pure white)           |
| `paper`      | #FBF9F5   | Lifted surfaces and cards                       |
| `stone`      | #D9D2C5   | Borders, dividers, quiet surfaces               |
| `brass`      | #B08D57   | Keystone, rules, accents                        |
| `brass-ink`  | #8A6A3B   | Brass for small text on light backgrounds       |
| `clay`       | #B5654A   | Italic accent phrases, used sparingly           |
| `warm-grey`  | #6B6660   | Captions and metadata                           |
| `olive`      | #3A3D2E   | Footer                                          |

## Components

- `PageHeader.astro`: eyebrow, headline with optional italic accent, lede, faint arch watermark
- `CtaBand.astro`: Night Pine closing call to action with arch watermark
- `ArchLine.astro`: outline arch for decoration (`draw` animates it on scroll)
- `YouTubeHeroCard.astro` / `YouTubeSection.astro`: homepage YouTube card and "From the channel" section (#watch).
  Markup comes from `src/lib/youtube-render.ts`, used both at build time and for the live refresh.
- Functions: `/api/latest-videos` (newest 3 videos as JSON, CDN cached ~1 hour) and `/watch/latest`
  (302 to the newest video, the stable link for bios and emails). Joshua posts about monthly; never claim a weekly cadence.
- Add `data-reveal` to any element to fade it in on scroll. Content stays visible without JavaScript.

## Security

`public/_headers` sets the Content-Security-Policy and other security headers on Netlify.
Adding any new outside service (analytics, forms, video) means adding its domain there.

## Before going live

1. Confirm the Calendly link in `src/pages/book.astro` is the right event.
2. Update the essay link in `src/pages/index.astro` (Roman Road section) to the real
   `joshuaspence.com` URL once that essay is published.
3. Fill in past venues on the Speaking page once engagements accumulate.
4. Share image lives at `public/og-image.png`; regenerate it if the brand changes.

## Sitemap

| Route           | File                          | Purpose                              |
|-----------------|-------------------------------|--------------------------------------|
| `/`             | `src/pages/index.astro`       | Home / primary conversion page       |
| `/how-we-work`  | `src/pages/how-we-work.astro` | Clarity Conversation framework       |
| `/services`     | `src/pages/services.astro`    | All offers with transparent pricing  |
| `/about`        | `src/pages/about.astro`       | Credentials, credibility             |
| `/speaking`     | `src/pages/speaking.astro`    | 5 keynote topics + booking pathway   |
| `/book`         | `src/pages/book.astro`        | Cal.com embed — single-purpose page  |

## Layout props

`Layout.astro` accepts:
- `title` — page title (appended "— The Clarity Practice", or bare for Home)
- `description` — meta description
- `minimalNav` — `true` on `/book` to suppress nav links (conversion focus)

## Cross-site relationship

This site and joshuaspence.com share design tokens and type scale.
Footer has a "From the desk of Joshua Spence ↗" link to joshuaspence.com.
Never move, rename, or restructure this folder — it's under active development.

## Speed and findability conventions (Nov 2026)

- **Images:** every photo ships as `public/images/name.webp` (max 1600w) plus `name-800.webp` for phones.
  Use the `.webp` path; `ImageBand` builds the srcset automatically. Add `eager` to an ImageBand near the top
  of a page. Give every `<img>` a width and height. Originals (.jpg/.png) stay in the folder as sources.
- **Fonts:** self-hosted through `@fontsource-variable/fraunces` and `@fontsource-variable/inter`, imported in
  `Layout.astro`, with the two first-screen files preloaded. No Google Fonts request, so the CSP allows fonts from 'self' only.
- **Structured data:** `Layout.astro` emits Person, ProfessionalService, and WebSite JSON-LD on every page.
  Add any new public profile to `sameAs` there. Essays get their own Article JSON-LD.
- **Sitemap, robots, llms:** `@astrojs/sitemap` (pinned ~3.2 for Astro 4), `public/robots.txt`, `public/llms.txt`.
  Update `llms.txt` when pages, prices, or offers change.
- **IndexNow:** key file in `public/`; `netlify/plugins/indexnow` pings after each production deploy.
- **Contrast:** small brass text never sits on dark backgrounds; use Parchment (#EFE7D8). The brass "Clarity"
  in the footer sub-mark is a logo and stays brass.
