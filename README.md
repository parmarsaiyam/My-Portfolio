# saiyamparmar.com

Personal portfolio. Next.js 14 App Router, React 18, TypeScript, hand-written
CSS, and a small file-backed CMS so the images and résumé can be swapped
without a deploy.

```bash
npm install
npm run dev          # http://localhost:3000
```

## What's here

| Path | |
| --- | --- |
| `app/` | Five public routes plus four generated case studies at `/work/[slug]` |
| `components/site/` | Everything the public pages render |
| `lib/projects.ts` | Case-study content — index, page and prev/next all read from it |
| `lib/cms/` | The image/document store behind `/admin` |
| `app/globals.css` | The whole design system. See [DESIGN.md](DESIGN.md) |
| `components/site/substrate-*.tsx` | The ambient canvas field — one scene per route, lazy-loaded so it is never in the critical path |

## Before deploying

1. `saiyamparmar.com` is the intended domain, but it is not purchased yet, so
   `NEXT_PUBLIC_SITE_URL` currently defaults to the live Netlify URL (set in
   both `lib/site.ts` and `netlify.toml`). Canonical tags, Open Graph, the
   sitemap and the JSON-LD all read from it. Once the domain is bought, update
   both of those and uncomment the redirect block in `netlify.toml`.
2. Set `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` for the CMS at `/admin`.
3. Upload a résumé PDF at `/admin`. Until one exists, every Résumé button is
   hidden rather than pointing at a 404.

## Scripts

```bash
npm run build               # production build; type errors fail it
npm run optimize:uploads    # convert CMS uploads to WebP, repoint the store
npm run generate:icon-css   # rebuild the Phosphor subset after adding an icon
npm run generate:icons      # rebuild brand marks from simple-icons
```

The store writes to `data/site-images.json` and `public/uploads/`, so it needs a
writable filesystem — fine on any normal server or container, and the three
functions that touch disk in `lib/cms/store.ts` are the only things that would
need repointing at a blob store for a read-only serverless target.
