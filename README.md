# SuperPeople

Training programs, e-books and 1-on-1 coaching by Vincent.

A full-stack web platform: marketing site, blog, member accounts, an e-book store with secure downloads, and a gated video training library.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router) + TypeScript |
| Styling | Tailwind CSS v4 + shadcn/ui |
| Design | Swiss Industrial Brutalism (paper substrate, carbon ink, hazard red) |
| Auth | Auth.js v5 (credentials, JWT sessions) + bcrypt |
| Payments | Stripe (falls back to demo mode when unconfigured) |
| Video | Bunny Stream (falls back to demo playback when unconfigured) |
| Motion | Motion (`motion/react`), reduced-motion aware |

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

> This is a Node app, not PHP. It does not run from a Laragon/Apache `.test` URL.

## Environment

Create `.env.local`:

```bash
# Required
AUTH_SECRET=<random 32-byte base64 string>
AUTH_TRUST_HOST=true

# Optional. Without these, the app runs in demo mode.
STRIPE_SECRET_KEY=sk_...      # real Stripe Checkout instead of demo purchase
BUNNY_LIBRARY_ID=...          # real protected video embeds instead of demo playback
```

## Structure

```
src/
  app/                 routes (home, blog, ebooks, programs, account, api)
  components/
    brutal/            design primitives (crosshair, barcode, telemetry strip)
    home/              landing page sections
    blog/ shop/ video/ feature components
  lib/
    data/              content + data access layer (users, purchases)
    actions/           server actions (auth, shop)
    stripe.ts bunny.ts third-party integrations
private/ebooks/        e-book files, served only via authenticated download route
```

## How access control works

- `/account` is protected by middleware; guests are redirected to `/login`.
- E-book downloads go through `/api/download/[slug]`, which verifies the session **and** that the user actually purchased the book (401 / 403 otherwise). Files live outside `public/` so they cannot be fetched directly.
- Video lessons marked `free` are previewable by guests; the rest require an account.

## Placeholders to replace

- **Logo** — `src/components/site/brand-mark.tsx` (currently a wordmark)
- **Photography** — cover images use `picsum.photos` seeds
- **E-book PDFs** — `private/ebooks/sample.pdf` is a placeholder
- **Copy & articles** — `src/lib/data/content.ts`

## Before going live

1. Move the user and purchase stores in `src/lib/data/` from local JSON to Postgres/Supabase. The exported function signatures stay the same, so nothing above that layer changes.
2. Add real Stripe keys and verify payments with a webhook (currently confirmed on the success redirect).
3. Upload videos to Bunny Stream and set each lesson's `bunnyId`.
4. Replace placeholder assets listed above.

## Scripts

```bash
npm run dev          # dev server (Turbopack)
npm run build        # production build
npm run type-check   # tsc --noEmit
npm run lint         # eslint
```
