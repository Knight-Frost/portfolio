# Elton Sakyi, portfolio

A single page laid out like a desk: the page is green felt, and the work sits on it as sheets of
paper. Anything on the green is Elton talking about how he works; anything on paper is the work.

The hero holds a small working ledger, a model of Wyncrest's financial core. Lines are only ever
appended, a correction is a new reversing line, a second rent charge for the same month is
refused, and the balance is never stored, only summed from the lines on each render.

Live: https://elton-sakyi-portfolio.vercel.app

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19, fully static |
| Language | TypeScript, `strict` + `noUncheckedIndexedAccess` |
| Styling | Hand-written CSS in `app/globals.css` |
| Fonts | `next/font`: Schibsted Grotesk (headings), Newsreader (reading), Caveat (margin notes only) |
| Hosting | Vercel |

The only client component is `components/ledger.tsx`. Everything else ships as static HTML.

## Where things live

```
app/            layout, the page, styles, and metadata routes (icon, OG image, sitemap)
components/     ledger.tsx (the hero model), marks.tsx (hand-drawn SVG pen marks)
content/        site.ts (links, margin notes), work.ts (the four projects, worded from the CV)
public/         Elton_Sakyi_CV.pdf (the Master CV; also reached via the old /Elton_Sakyi_Resume.pdf redirect)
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
