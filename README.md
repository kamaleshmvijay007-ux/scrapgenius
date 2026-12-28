# ScrapGenius — Paper to Buildings, Reimagined

A funny, practical, cross-device **Progressive Web App (PWA)** that turns anything wasted — from a single scrap of paper to giant abandoned buildings — into witty roasts and step-by-step reuse blueprints.

## Features (Phase 1)
- **Every Scale Supported (30 Curated Items + Smart Fallback):**
  - **Tiny / Daily (`micro`):** Scrap paper, plastic bottles, cardboard boxes, dead LED bulbs, glass jars, old slippers, cracked mugs, newspapers, shampoo bottles, T-shirts, egg cartons, toothbrushes, paper cups, shoe boxes, coconut shells, milk pouches, spare spoons.
  - **Home & Big Items (`midi`):** Rusted bicycles, broken chairs/furniture, old denim jeans, cracked plastic buckets, dead keyboards/CDs.
  - **Buildings & Spaces (`macro`):** Empty rooftops (*mottai maadi*), abandoned houses/old buildings, closed factories/warehouses, vacant plots/empty land, unused shops/garages, closed cinema halls/auditoriums.
- **Multilingual UI & Roasts:** Switch instantly between **Tanglish**, **தமிழ் (Tamil)**, and **English**.
- **Comedy Roast Mode ↔ Serious Plan Mode** with multiple roasts per item.
- **Cross-Device Scanner:** Live camera (`getUserMedia`), gallery photo upload, and instant text search.
- **3 Blueprint Tiers:** *Quick Flip*, *Smart Upgrade*, and *Mega Vision* with interactive checklists, progress bars, action timers, and safety warnings.
- **My Saves & Badges:** Local progress tracking (`localStorage`) and shareable PNG roast cards (`<canvas>`).
- **Installable Offline PWA:** Works on Android, iPhone, iPad, Windows, macOS, and Linux via `manifest.json` + `sw.js`.

## Project Structure
- `index.html` — Responsive app shell
- `styles.css` — Light/Dark eco-maker studio design system
- `data.js` — Core multilingual waste items & UI copy
- `data-scales.js` — Full paper-to-buildings expansion & scale-aware fallback generator
- `app.js` — Scanner, timer, checklist, badges, PNG share card, and Phase 2 Vision AI hook (`analyzeWithRealVisionAI`)
- `manifest.json` & `sw.js` — PWA metadata & offline cache
- `icons/` — App icons (`192x192`, `512x512`, maskable)

## Local Run
Serve with any static HTTP server (needed for camera & service worker):
```bash
python3 -m http.server 8000
```
Open `http://localhost:8000` in your browser.

## Live Deployment (GitHub Pages)
Push to `main` — the included workflow `.github/workflows/deploy-pages.yml` deploys automatically to GitHub Pages (HTTPS enabled for mobile camera + PWA install).

In GitHub repo settings: **Settings → Pages → Source → GitHub Actions**.

## Phase 2 Roadmap (Real Vision AI)
Plug a secure backend endpoint (calling Gemini Vision API with your server-side API key) into `analyzeWithRealVisionAI(imageDataUrl)` inside `app.js` to auto-detect any object or building directly from photos.
