# Seedance Studio Website

A responsive React + Vite multi-page website inspired by the supplied visual references.

## Included
- Home page with autoplay muted looping hero video, inquiry form and stats
- Horizontally scrollable video showcase cards
- Split video + feature story section
- Scrollable creator review panel
- FAQ accordion
- Separate Header and Footer components with their own CSS
- Separate route pages: Features, Pricing, Download, Contact, Blog and Login
- AI Tools dropdown in the navbar
- Individual page CSS; no shared `common.css` and no `data.js`

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Video sources
The demo uses public sample MP4 URLs so the video elements can be tested immediately. Replace the `demoVideo` and card video URLs in `src/pages/Home.jsx` with your own licensed course / brand videos before production.

## Branding
The reference screenshots did not include a standalone logo asset. The header currently uses a text-based Seedance Studio mark; replace it with your official logo in `src/components/Header.jsx` and `src/components/Footer.jsx` if required.
