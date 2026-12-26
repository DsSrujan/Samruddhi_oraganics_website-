# Samruddhi Organics — Website

Production-ready React + Vite + Tailwind CSS + Three.js web app for **Samruddhi Organics** (Dakshina Kannada / Mangaluru belt, Karnataka).

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Updating Contact Details & Packaging Images

All business constants live in a single file: [`src/config/siteConfig.js`](src/config/siteConfig.js).

- **Contact info:** Update `email`, `phoneDisplay`, and `whatsappNumber` (digits only, with country code, e.g. `91XXXXXXXXXX`).
- **Studio packaging PNGs (optional):** Drop high-res front/back label images into `public/packaging/` and set `packagingTextures.frontUrl` / `packagingTextures.backUrl`. Leave them `null` to use the built-in high-DPI procedural label textures.

## Deployment

Ready for one-click deployment on **Vercel**, **Netlify**, **Cloudflare Pages**, or **Render** (build command: `npm run build`, output directory: `dist`).
