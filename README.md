# Sri BalaTripuraSundari Temple Website (`balatemple.com`)

Code-managed rebuild of [balatemple.com](https://www.balatemple.com) using **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, configured for **free static hosting on Render.com** (`output: "export"`).

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & Typecheck

```bash
npm run typecheck
npm run lint
npm run build
```

`npm run build` outputs the fully static site to `./out/`.

## Testing

```bash
npm test              # Vitest unit/data tests
npm run test:watch    # Vitest in watch mode
npm run test:coverage # Coverage report (text + HTML in ./coverage)
npm run test:e2e      # Build static export and run Playwright E2E tests
npm run test:all      # Unit tests followed by E2E tests
```

- **Unit tests** (`tests/unit/`) cover the ICS calendar builder, data integrity (posts, gallery assets, events, temple info), sitemap/robots, and `render.yaml`.
- **E2E tests** (`tests/e2e/`) exercise the static export through a local server that mirrors `render.yaml` redirects/headers, covering every route, navigation, mobile menu, gallery lightbox/filters, newsroom filters, redirects, and headers.
- Playwright requires Chromium once per machine: `npx playwright install chromium`.
- To run the same E2E suite against the live deployment:

```bash
PLAYWRIGHT_BASE_URL=https://bala-temple-website-2im5.onrender.com npm run test:e2e
```

## Deploying on Render.com (Free Static Site)

1. Push this repository to GitHub.
2. In Render, create a new **Blueprint** (auto-detects `render.yaml`) or a **Static Site**:
   - **Build Command:** `npm ci && npm run build`
   - **Publish Directory:** `out`
3. Add your custom domain (`balatemple.com` & `www.balatemple.com`) in Render's domain settings and update DNS records when ready to cut over from Wix.

> **Why Static Site ($0/mo) instead of Web Service?**
> Both have a free Render tier, but a **Static Site** serves pre-built HTML/CSS/JS over a CDN with **no sleeping and zero cold starts**. A free **Web Service** runs a Node.js process that sleeps after 15 minutes of inactivity (~50s wake-up delay). When you later add live RSVP emails or an admin dashboard, remove `output: "export"` from `next.config.ts` and switch to a Web Service (or keep the static site and call an external API/service).

## Pending `<TO BE ADDED>` Items

Search the codebase for `<TO BE ADDED>` to locate everything intentionally left blank pending follow-up details or Wix exports:

- **Email address** (`src/data/temple.ts`, `src/app/contact-us/page.tsx`) — no contact email was listed on the live Wix site; add when available.
- **Tamil/Sanskrit Koti Archana Namavali PDF** (`src/data/koti-archana.ts`) — Telugu, Kannada, and Malayalam PDFs are in `public/pdf/`; the Tamil/Sanskrit Namavali PDF is still missing.
- **Koti Archana MP3 (30:24)** (`src/data/koti-archana.ts`) — host `Sri Bala Sahasranamavali by KMS.mp3` on Cloudflare R2 (or another public URL) and set `KOTI_ARCHANA_AUDIO.audioPath`; intentionally not stored in git because the file is ~42 MB.
- **3 Gallery MP4 videos** (`src/data/gallery.ts`) — poster images are already mirrored locally; export original MP4 files from Wix Media Manager when ready.
- **Covid Etiquettes section** (`src/app/contact-us/page.tsx`) — confirm whether to populate or remove.

## Project Structure

- `src/app/` — Next.js App Router pages (`/`, `/about-temple`, `/koti-archana`, `/events`, `/gallery`, `/newsroom`, `/newsroom/[slug]`, `/contact-us`), plus `sitemap.ts` and `robots.ts`
- `src/components/` — `Header` (with native `<dialog>` scroll-snap mobile drawer), `Footer`, `GalleryClient` (with native `<dialog>` lightbox), `NewsroomClient`, `PendingBadge`
- `src/data/` — Typed content modules (`temple.ts`, `ashtotram.ts`, `events.ts`, `gallery.ts`, `posts.ts`, `koti-archana.ts`)
- `src/lib/ics.ts` — RFC-5545 `.ics` calendar export helper ready for upcoming events
- `public/images/` — 35 locally mirrored images from the live site
- `render.yaml` — Render.com Static Site Blueprint with legacy Wix URL redirects
