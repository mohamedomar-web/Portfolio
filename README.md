# Mohamed Omar — Developer Portfolio

Bilingual (**English LTR / Arabic RTL**) developer portfolio built with **Next.js 16 (App Router)**, **TypeScript**, and **Tailwind CSS v4**, connected directly to the **GitHub REST API with 1-hour ISR caching** and deployed on **Vercel**.

- **Live Portfolio:** [mohamedomar-web.vercel.app](https://mohamedomar-web.vercel.app)
- **GitHub:** [@mohamedomar-web](https://github.com/mohamedomar-web)
- **Email:** `mohamed_dev11@hotmail.com`
- **Telegram:** [@mohammad009](https://t.me/mohammad009)

## Highlights

- **Eye-Comfort Warm Theme ("Le Confort"):**
  - **Warm Light Mode:** Soft paper linen (`#F6F3EC`) with terracotta (`#B85D3B`) accents — no harsh `#FFFFFF`.
  - **Soft Charcoal Dark Mode:** Warm charcoal (`#171614`) with amber copper (`#D9825B`) accents — no harsh `#000000`.
  - Zero-flash pre-hydration script preserving theme & language across reloads.
- **Bilingual (EN Default LTR + AR RTL):**
  - `Bricolage Grotesque` + `Source Sans 3` + `JetBrains Mono` for English, and `Readex Pro` for Arabic.
- **Live GitHub API + ISR Caching:**
  - Syncs profile, public repositories, and byte-level language distribution from `mohamedomar-web` with `revalidate: 3600` and a built-in fallback snapshot (`src/data/fallback-github.ts`).
- **Repository Visibility Control:**
  - **GitHub Topics:** Add `portfolio-hide` to hide any repo or `portfolio-featured` to feature it.
  - **Admin Console (`/admin`):** Set `PORTFOLIO_ADMIN_USERNAME`, `PORTFOLIO_ADMIN_PASSWORD`, and `GITHUB_TOKEN` (with `repo` scope) in Vercel Environment Variables to sign in, toggle visibility/featured status, and revalidate cache (`POST /api/revalidate`).
  - **Environment Overrides:** `PORTFOLIO_HIDDEN_REPOS`, `PORTFOLIO_INCLUDED_REPOS`, `PORTFOLIO_FEATURED_REPOS`.

## Local Development

```bash
npm install
npm run dev
```
