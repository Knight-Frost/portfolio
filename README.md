# Elton Sakyi, portfolio

A dark, night-office portfolio built from the "Premium Developer Portfolio UI Moodboard": navy,
gold and cream, a serif display face, photographic hero, toolkit tiles, an experience timeline
and project cards. Each project card opens its own page with the full story from the CV; the
Wyncrest page carries a working model of its append-only ledger.

Live: https://elton-sakyi-portfolio.vercel.app

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19, fully static |
| Language | TypeScript, `strict` + `noUncheckedIndexedAccess` |
| Styling | Hand-written CSS in `app/globals.css`, dark and light themes from one token set |
| Fonts | `next/font`: Newsreader (headings), Inter (body) |
| Hosting | Vercel |

Client components are kept to three: the header (scroll-spy and theme toggle), the
"View all skills" disclosure, and the ledger demo. Everything else ships as static HTML.

## Where things live

```
app/                  layout (header, footer), home page, styles, metadata routes
app/projects/[id]/    one statically generated page per project
components/           site-header, skills-more, ledger, icons
content/              site.ts (links, toolkit, full skills list), work.ts (projects, experience)
public/media/         photos cropped from the moodboard
public/icons/         devicon logos (MIT), AWS and MySQL recoloured for navy tiles
public/               Elton_Sakyi_CV.pdf (the Master CV; /Elton_Sakyi_Resume.pdf redirects to it)
```

## Building without putting node_modules in iCloud

This repo sits in `~/Documents`, which is synced to iCloud. Don't install dependencies here. Copy the
source somewhere outside iCloud, build there, and delete the copy afterwards:

```bash
rsync -a --exclude node_modules --exclude .next --exclude .git ./ /tmp/portfolio-build/
cd /tmp/portfolio-build && pnpm install && pnpm typecheck && pnpm lint && pnpm build && pnpm start
```

Vercel builds on its own servers, so deploying needs no local install.

## Content rules

- Every claim comes from the CV. If the CV changes, `content/work.ts` changes with it.
- No em dashes anywhere in the copy.
- No phone number on the site.
- The photos are crops of the moodboard and only about 800px wide at the source; replacing them
  with full-resolution originals in `public/media/` (same file names) will sharpen them.
