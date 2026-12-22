# Musive — Music & Culture

A dark, responsive frontend concept for a Zambian music discovery and culture platform.

## Stack
- React + Vite
- CSS design system (custom properties)
- Lucide icons
- Local demo content in `src/data.js`

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Current scope
This repository currently contains a frontend prototype only. Search, genre filtering, sample player controls, and newsletter form feedback are client-side demonstrations. Authentication, artist submissions, payments, real audio streaming, analytics and persistence are not connected yet.

All displayed songs and artist names are illustrative demo data. Replace them with licensed or artist-authorised content before public launch.

## Deploy
Connect this repository to Cloudflare Pages with:
- Build command: `npm run build`
- Build output directory: `dist`
- Framework preset: Vite