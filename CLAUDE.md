# ROSHAI website: build brief for Claude Code

This repository builds roshai.co, the public site of ROSHAI (Responsible Open-Source Human-Augmented Intelligence), an independent intelligence practice in the San Francisco Bay Area founded by David Schoeller-Diaz. Read this file in full before writing code.

## Scope for this build (v2, December 2026)

- `/` : the landing page, read in one pass: hero, paths (three buyers, each with its offers and one-page summary link), method (machine and human lanes), a short pointer to the published case, principal, contact, footer.
- `/about/` : the depth one click away: vision and values, problem (sourced figures), limits, and the Costanoa panel.
- A site header on every Violet page: the mark, links to Who ROSHAI serves, Published case, About and Costanoa (labels in `## nav` of `landing.md`), and a Book a call link. No "Method" link.
- `/one-pagers/` and `/costanoa/` : see their sections below.
- `/stress-test` : the published demonstration case, with the report and carousel PDFs in `public/case/`.
- `/llm-info` : plain facts page for AI assistants, Paper theme.
- `/llms.txt` : plain-text mirror of `/llm-info`.
- `/404` : minimal, on-brand.

Do not add a blog, a newsletter signup, a contact form, testimonials, client logos, counters or an "Ask AI" button row. The URL structure must leave room for a later `/writing/<slug>` route without changing any existing URL.

## Stack

- Astro, static output, no client-side framework. Ship zero JavaScript unless a feature below requires it. One scoped exception: `public/costanoa/assets/cold-audit.js`, loaded only by `/costanoa/cold-audit.html` (the interactive Cold Audit: three decisions, four endings, live ledger board). It uses no storage, no cookies and no network requests. No other page may load JavaScript.
- Costanoa lives as static HTML under `public/costanoa/`, copied verbatim to `/costanoa/` at build. Its images are self-hosted in `public/costanoa/assets/img/` (WebP, resized only). Costanoa text says "scenario exercise", never "simulation"; the board is a discussion device, not a model; no results claims until the exercise has been run.
- Plain CSS with custom properties. No Tailwind, no CSS-in-JS.
- Fonts self-hosted from npm (`@fontsource/ibm-plex-sans`, `@fontsource/ibm-plex-mono`, `@fontsource/saira`). Never load Google Fonts or any other font CDN at runtime.
- Hosting: GitHub Pages via `.github/workflows/deploy.yml`, build `npm run build`, output `dist`. The domain roshai.co is registered at Squarespace and points to GitHub Pages by DNS.
- Node LTS. Keep dependencies to Astro, the three font packages and `@astrojs/sitemap`.

## Hard constraints

1. **No third-party requests at page load.** No analytics beacons, embeds, iframes, remote fonts, remote images or CDN scripts. The built HTML may contain outbound links (`<a href>`) only to the booking page, LinkedIn, `mailto:contact@roshai.co`, and the cited sources of the problem figures.
2. **No cookies, no localStorage.** The footer states this; keep it true.
3. **Booking is a plain link**, opening in a new tab with `rel="noopener noreferrer"`. Do not use Google's scheduling button script or iframe. There is one booking URL, the scoping page in `contact.primary_url` of `landing.md`; every page, one-pager, Costanoa page and `llm-info.md` uses that same URL. Do not add short links or other calendars.
4. **Copy comes only from `content/landing.md`, `content/stress-test.md`, `content/llm-info.md` and `content/one-pagers.md`, plus the Costanoa static pages in `public/costanoa/`.** Do not write, rephrase or add marketing copy. If a section needs words that are not in the content files, leave a visible `[COPY NEEDED]` marker and report it.
5. **Accessibility:** WCAG 2.2 AA. Text contrast at least 4.5:1 (3:1 at 24 px and above). Visible focus ring in `--focus`. Respect `prefers-reduced-motion`. One `h1` per page. Every image has meaningful alt text.
6. **Layout works from 360 px wide** with a 16 px side gutter and no horizontal scroll.

## Content files

`content/landing.md` and `content/llm-info.md` are final. Parse `landing.md` into typed data at build time (a small helper in `src/lib/content.ts`) and render from that data; do not paste copy into components.

Format of `landing.md`: each `## name` is one section, in page order: `hero`, `problem`, `paths`, `proof`, `method`, `limits`, `principal`, `contact`, `footer`. Internal URLs in the content start with `/` and are made base-aware with `u()` from `src/lib/content.ts`. `key: value` lines are single-line fields. A key with nothing after the colon (`body:`) owns the paragraphs that follow it. `### name` opens a repeated item (`stat`, `path`, `error`, `step`, `commitment`, `item`). Method steps carry `kind: machine` or `kind: human`, which sets the tile color.

There is no Publications section at launch. Do not build one; the layout must simply make room for adding it between `method` and `principal` later (render it only if `content/publications.json` exists and is non-empty).

`llm-info.md` is ordinary Markdown. Render it as the body of `/llm-info` and copy it verbatim to `/llms.txt`.

## Brand tokens

Source of truth: the ROSHAI design system. Use these exact values. Define them once in `src/styles/tokens.css`.

```css
:root {
  /* palette */
  --violet: #2d0196;
  --aqua: #10ffe2;
  --periwinkle: #4c5fd1;
  --periwinkle-light: #8e9bf2;
  --tangerine: #ffa168;
  --deep-violet: #1c0a5c;
  --ink: #12062e;
  --paper: #f6f5fb;
  --graphite: #3c3c3b;
  --lavender: #c9c3ef;
  --muted: #5b5678;

  /* semantic, Violet theme (landing page) */
  --surface: var(--violet);
  --surface-raised: var(--deep-violet);
  --surface-sunken: var(--ink);
  --text: var(--paper);
  --text-muted: var(--lavender);
  --heading: var(--aqua);
  --line: var(--periwinkle-light);
  --machine: var(--periwinkle-light);
  --human: var(--tangerine);
  --on-human: var(--ink);
  --focus: var(--aqua);

  /* spacing */
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px;
  --space-6: 24px; --space-8: 32px; --space-12: 48px; --space-16: 64px; --space-32: 128px;

  /* radius and strokes */
  --radius-sm: 4px; --radius-md: 12px; --radius-lg: 24px;
  --stroke-hairline: 1px; --stroke-inline: 3px; --stroke-connector: 4px;
}

/* Paper theme, used on /llm-info */
[data-theme="paper"] {
  --surface: var(--paper);
  --surface-raised: #ffffff;
  --surface-sunken: #edebf7;
  --text: var(--graphite);
  --text-muted: var(--muted);
  --heading: var(--violet);
  --line: var(--periwinkle);
  --machine: var(--periwinkle);
  --focus: var(--violet);
}
```

The landing page is Violet theme only. Do not add a light-mode switch for it.

### Color rules

- Aqua is for display headings, the wordmark and key figures on dark grounds. Never on white or paper.
- **Tangerine means a human.** Use it only for human steps, human gates and the human figure in the proof. Never decorative, never a button color.
- Periwinkle is never body text on violet. Use `--periwinkle-light` for lines on violet.
- `deep-violet` panels on the violet ground need a `--line` outline, because the two violets are close in value.
- Design reference: the v5 Stress-Test report and carousel. Dark violet ground with a diagonal gradient (#12063a to #3a13b4) and a faint 48 px grid, white display headings with the key phrase in aqua, translucent deep-violet panels with a periwinkle-light outline, an aqua outline on the one highlighted panel, mono labels, and quiet HUD details (corner ticks, a dashed ring, a tick ruler) in the hero only.
- No glows, glass blur or drop shadows.

## Typography

| Role | Family | Use |
| --- | --- | --- |
| Display | `"Sporty Pro", Saira, "Arial Black", sans-serif`, weight 800 | Headline, section headings |
| Text | `"IBM Plex Sans", Helvetica, Arial, sans-serif`, 400/500/600 | All readable text |
| Data | `"IBM Plex Mono", ui-monospace, Menlo, monospace`, 400/500 | Eyebrows, audience labels, captions |

- Sporty Pro is licensed and not yet in the repo. Build with Saira 800 as the display face. When `public/fonts/SportyPro-Black.woff2` appears, add the `@font-face` and nothing else changes.
- Eyebrows: uppercase Plex Mono, 14 px, letter-spacing 0.16em, `--text-muted`.
- Web scale: hero headline `clamp(36px, 5vw, 60px)` with a 24ch measure, so the hero stays a landscape band over its photo; section headings `clamp(28px, 4.5vw, 44px)`; body 16 px / 26 px; small 13 px / 20 px. Display text never below 20 px.
- Measure for body text: 60 to 72 characters.

## Shape language

- Content sits in flush stacked blocks: narrower above, wider below, echoing the stacked R / OS / HAI logo.
- Corners: `--radius-sm` for buttons and tags, `--radius-md` for cards, `--radius-lg` for the headshot frame.
- The inline stroke (a 3 px inset outline in `--line`) may frame one element on the whole page, the hero or the method diagram, not both.
- Subtle HUD detail is allowed at the edges of the hero only: thin `--line` corner ticks or a mono coordinate-style label. Keep it quiet. The data-interface banner style belongs on covers, never behind body text.

## Section specs

Section structure and copy live in `content/landing.md`; `src/pages/index.astro` renders them. Human steps, human gates and the human figure use tangerine; machine steps use a periwinkle-light outline. The principal headshot keeps Astro's image pipeline (AVIF, WebP, JPEG fallback).

## Metadata

- `<title>`: "ROSHAI · Human-Augmented Intelligence"
- Meta description: the positioning line from the hero.
- Open Graph and Twitter card with `public/og.png` (1200 x 630, violet ground, aqua solid mark, the headline in display type). Generate it once at build time or commit a static file.
- Canonical URL `https://roshai.co/`.
- JSON-LD on `/`: an `Organization` (name, alternateName, url, logo, sameAs LinkedIn, founder) and a `Person` for the founder with `jobTitle` "Founder and Principal Analyst". Facts only from the content files.
- Favicon and apple-touch-icon from `roshai-mark-solid-on-violet.png` (resize with Astro's image pipeline or `sharp`; 32, 180 and 512 px).
- `robots.txt` allowing all, pointing to the sitemap. `llms.txt` at root.

## Distinctiveness check

ROSHAI must not resemble the site of any firm David has worked with. Before calling the build finished, confirm none of the following is present: dark navy grounds, gold or amber accents, serif display type, an all-services grid of five or more items, a press-logo strip, or "peace of mind" style reassurance copy.

## Writing rules for any text you are allowed to generate

These cover alt text, aria labels, the 404 page and code comments that render.

- ROSHAI is "it", never "we".
- Say "human-augmented". Never "human-in-the-loop".
- Say "online record", not "public record".
- No em dashes, no emoji, no hype words (revolutionize, unlock, seamless, cutting-edge, game-changer).
- Never name clients or engagements.

## Acceptance checks (run before reporting done)

1. `npm run build` succeeds with no warnings.
2. Outbound domains in `dist` are limited to roshai.co, calendar.google.com, linkedin.com, beta.voyage.io (Costanoa), schema.org, sitemap namespaces and the cited source domains.
3. `grep -rn '—' content dist` returns nothing.
4. Lighthouse on `/` (mobile): Performance, Accessibility, Best Practices and SEO all at 95 or above.
5. Page weight for `/` under 500 KB including fonts and the headshot.
6. Keyboard-only pass: every link and button reachable, focus ring visible on violet.
7. Visual check at 360, 768 and 1440 px wide.

Report results as a short list. Flag any `[COPY NEEDED]` markers left in the build.

## Deployment (David runs these; do not attempt without being asked)

1. Merge to `main`; the workflow builds and deploys to GitHub Pages.
2. Custom domain: in the repo's Pages settings set roshai.co, then at Squarespace add the GitHub Pages apex A records and a `www` CNAME to `schoellerdiaz.github.io`. Enforce HTTPS once the certificate issues.
3. Done December 2026: `base` removed, site served from the roshai.co root. The custom domain is bound in the repo's Pages settings. `public/CNAME` (roshai.co) is kept as a record of intent; this repo deploys through a GitHub Actions workflow, and GitHub ignores the file in that mode, so the Pages setting is what binds the domain.
4. roshai.net: forward to `https://roshai.co` with a 301 from Squarespace domain settings.
5. No analytics script. Rely on GitHub's traffic view or server-side figures only.

## Assets (supplied)

| File | Use |
| --- | --- |
| `src/assets/principal.jpg` | Principal headshot, 800 x 800, about 63 KB, served through Astro's image pipeline. Do not re-crop. |
| `brand/roshai-mark-aqua-transparent.png` | Header and hero mark on the violet ground. |
| `brand/roshai-mark-solid-on-violet.png` | Favicon, apple-touch-icon and the Open Graph image. |
| `brand/roshai-mark-violet-transparent.png` | `/llm-info` (Paper theme) header. |
| `brand-source/roshai-mark-inline-on-violet.png` | Kept outside `public/` so it does not ship. Optional hero moment at 200 px or wider only; move it back into `public/brand/` if used. |

The logos are 1600 x 1600 PNGs, not SVGs. Use them as supplied: scale them down with CSS or the image pipeline, never redraw, trace, recolor or approximate them. Always set explicit `width` and `height`.

`public/fonts/SportyPro-Black.woff2` is not supplied yet. Build with Saira 800 for display type.

## Brand photos (December 2026)

- Source: Google Drive, ROSHAI > ROSHAI Visual Resources > 04 Express edits, only. Never use 03 Branded images where a 04 version exists, never hotlink Drive, never generate or pull stock images.
- Crops live in `src/assets/photos/`, made by `scripts/crop-photos.mjs` (crop and resize only, no tint or filter). Alt text and slot mapping are in `src/lib/photos.ts`; images render through `src/components/Photo.astro` (AVIF, WebP, JPEG).
- Not for publication: children-class-in-damaged-building and ruined-tower-with-antennas (_hold), peer-support-group (_restricted), and the 1080x1080 test variants.
- No gradients, glows, shadows, overlays or CSS filters on images. Section grounds are flat violet and deep violet.
- Governing rule: landing-page photos enhance the content they sit with; no standalone framed photo unless the image is central to the message; documentary field photos belong on deep-dive pages. On the landing page a photo sits inside the box whose content it illustrates (the volunteers and vidigal photos in the two nonprofit offers, the records photo in the leaders offer). Where text sits over an image, the text sits in a solid box.
- `topographic-contours` has no subject and is used only as a background wash, never framed: full-bleed at 10% opacity across every one-pager sheet, and behind the firms route on the landing page. This wash is the one opacity exception.
- Retina: the hero (2400 x 1350) and the three bands (2400 x 600) keep 2400 in their `widths`. `/` must stay under 500 KB at 1x and at 2x.

## Vision section

`## vision` in `landing.md` is one paragraph plus three to five `### value` items. It may carry one line that frames accountability work as a horizon the method serves, never as current work. It names no programs, sprints, funders, employers or partner institutions, and makes no results claims.

## One-pagers

`/one-pagers/` and `/one-pagers/<slug>/` render `content/one-pagers.md`, pulling the founder bio, proof figures, method steps and errors from `landing.md`. Each sheet is 210 x 279 mm so one layout prints on A4 and US Letter. After changing a sheet, rebuild, start `astro preview --port 4403`, run `node scripts/make-onepager-pdfs.mjs`, and rebuild so the PDFs in `public/one-pagers/pdf/` ship. Bio rule for collateral: no named employers, and no stated language capability.
