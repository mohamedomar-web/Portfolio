<div align="center">

# Mohamed Omar — Developer Portfolio

**Bilingual (EN LTR / AR RTL) Portfolio · Live GitHub API Sync · Eye-Comfort Warm Theme**

*Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Vercel ISR · Vercel Private Blob*

[![Live Website](https://img.shields.io/badge/Live%20Portfolio-mohamedomar--web.vercel.app-B85D3B?style=for-the-badge&logo=vercel&logoColor=FCFBF8)](https://mohamedomar-web.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-171614?style=for-the-badge&logo=nextdotjs&logoColor=ECE7DF)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

</div>

---

## Overview | نظرة عامة

A fast, bilingual (**English LTR default** & **Arabic RTL**) developer portfolio for **Mohamed Omar** ([`@mohamedomar-web`](https://github.com/mohamedomar-web)), connected directly to the **GitHub REST API** with **1-hour ISR caching** and a protected **`/admin`** console backed by **Vercel Private Blob** for instant 1-click project visibility control.

بورتفوليو ثنائي اللغة (**الإنجليزي كوضع افتراضي LTR** + **العربي RTL**) مربوط مباشرة بـ **GitHub API** مع تخزين مؤقت (ISR) ولوحة تحكم **`/admin`** لاختيار المشاريع الظاهرة والمميزة بضغطة واحدة.

- **Live URL:** [https://mohamedomar-web.vercel.app](https://mohamedomar-web.vercel.app)

---

## Key Features

- **Eye-Comfort Warm Theme ("Le Confort"):**
  - **Warm Light Mode:** Soft paper linen (`#F6F3EC`) canvas and `#FCFBF8` surfaces with terracotta (`#B85D3B`) accents — no harsh `#FFFFFF`.
  - **Soft Charcoal Dark Mode:** Warm charcoal (`#171614`) canvas and `#1F1E1B` surfaces with amber copper (`#D9825B`) accents — no harsh `#000000`.
  - **Zero-Flash Hydration:** Pre-hydration inline script applies saved theme and language/direction before first paint.
- **Bilingual (EN / AR):**
  - `Bricolage Grotesque`, `Source Sans 3`, and `JetBrains Mono` for English, and `Readex Pro` for Arabic RTL.
- **Live GitHub API + 1-Hour ISR Caching:**
  - Fetches profile, public repositories, and byte-level language breakdowns (`revalidate: 3600`, `tags: ['github-portfolio']`) with a resilient fallback snapshot (`src/data/fallback-github.ts`).
- **Protected `/admin` Visibility Console:**
  - Username + Password Sign In (`PORTFOLIO_ADMIN_USERNAME` + `PORTFOLIO_ADMIN_PASSWORD`).
  - Instant 1-click **Show / Hide** and **Featured** toggles persisted in **Vercel Private Blob**, with immediate cache revalidation (`revalidateTag` + `revalidatePath`).

---

## Warm Color Palette

| Token | Warm Light (Linen) | Soft Charcoal Dark | Role |
|---|---|---|---|
| `--bg-canvas` | `#F6F3EC` | `#171614` | Primary background |
| `--bg-surface` | `#FCFBF8` | `#1F1E1B` | Cards & elevated surfaces |
| `--bg-subtle` | `#EDE8DE` | `#2A2824` | Badges & hover states |
| `--text-primary` | `#221F1A` | `#ECE7DF` | Primary text |
| `--text-secondary` | `#5C5549` | `#ACA497` | Descriptions & body |
| `--accent` | `#B85D3B` | `#D9825B` | Buttons, links & highlights |

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `GITHUB_USERNAME` | Optional | Defaults to `mohamedomar-web` |
| `PORTFOLIO_ADMIN_USERNAME` | For `/admin` | Admin sign-in username |
| `PORTFOLIO_ADMIN_PASSWORD` | For `/admin` | Admin sign-in password |
| `BLOB_READ_WRITE_TOKEN` | Auto (Vercel Blob) | Persists `/admin` Show/Hide & Featured selections |
| `GITHUB_TOKEN` | Optional | Raises GitHub API rate limit from 60 to 5,000 req/hr |
| `REVALIDATE_SECRET` | Optional | Protects `POST /api/revalidate` |
| `PORTFOLIO_HIDDEN_REPOS` | Optional | Comma-separated repo names to hide |
| `PORTFOLIO_FEATURED_REPOS` | Optional | Comma-separated repo names to feature |

---

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

---

## Contact

- **Portfolio:** [https://mohamedomar-web.vercel.app](https://mohamedomar-web.vercel.app)
- **Email:** `mohamed_dev11@hotmail.com`
- **Telegram:** [@mohammad009](https://t.me/mohammad009)
- **GitHub:** [@mohamedomar-web](https://github.com/mohamedomar-web)
