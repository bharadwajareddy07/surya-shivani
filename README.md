# Mana Pelli — Surya & Shivani

A mobile-first bilingual (English & Telugu) wedding invitation website for **Surya & Shivani** (**Sunday, 13 December 2026** at **Whispering Oaks, Julian, NC**). Built with Next.js (App Router, static export), React, TypeScript, and **hand-written CSS**.

## Features

- **Bilingual (EN / తె):** Instant language toggle across the header, hero, couple details, invitation, venue, and footer.
- **Hero & Live Countdown:** Real-time countdown to the wedding, **Open the invitation**, and a highlighted **See Live** button (which pauses background music on click).
- **Invitation & Video Modal:** Traditional Telugu/English invitation card with a **Video invitation** YouTube embed modal, **Share on WhatsApp** (native Web Share on mobile with WhatsApp fallback), and **Add to calendar**.
- **Venue & Directions:** Venue photo, address, Google Maps directions link, and guest arrival notes.
- **Background Wedding Music:** Plays `/audio/kalyanam-vaibhogam.mp3` on open (with instant first-gesture unmute when browser autoplay is blocked) and automatically pauses when switching tabs, returning to the home screen, or opening the live stream / video invitation.
- **PWA Ready:** Configured with `manifest.webmanifest` and custom home-screen icons (`public/icon-192.png`, `public/icon-512.png`, `public/icon-maskable-512.png`, `public/apple-icon.png`).

## Run Locally

```bash
npm ci
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Project Structure

- `src/data/wedding.ts` — Wedding dates, couple details, venue address, and bilingual UI copy.
- `src/components/sections/` — `hero.tsx`, `couple-section.tsx`, `invitation-section.tsx`, and `venue-section.tsx`.
- `src/hooks/use-ambient-audio.ts` — Background music controller with autoplay fallback and tab-visibility pause.
- `public/images/` — Couple portraits and brand logo (`logo.jpg`).
- `public/audio/` — Wedding song (`kalyanam-vaibhogam.mp3`).

## Deployment

The app is configured for static export (`output: "export"` in `next.config.ts`, outputting to `./out`):

- **Cloudflare Workers:** `wrangler.jsonc` serves `./out` directly via `npm run build` and `npx wrangler deploy`.
- **GitHub Pages:** `.github/workflows/deploy.yml` builds `./out` with `basePath: "/sunny"` (when `GITHUB_ACTIONS=true`) and deploys on pushes to `main`.
