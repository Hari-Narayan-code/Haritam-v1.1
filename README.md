# Haritam — Single-Page Site (Technical Rebuild)

This build satisfies the functional spec and is **identity-ready**. To preserve the **exact visual identity**, replace tokens in `/assets/css/brand.css` with your current colors, fonts, and spacing, drop your **logo.svg**, and replace the placeholder images with optimized AVIF/WebP + JPEG fallbacks.

## Where to put brand assets
- Logo: `/assets/images/logo.svg` (then swap the `<span class="text-brand">` with `<img src="/assets/images/logo.svg" alt="Haritam">` in header & footer).
- Fonts: add WOFF2 files to `/assets/fonts/` and declare `@font-face` in `/assets/css/styles.css`. Preload via `<link rel="preload">` in `<head>`.

## Content to update
- Hero and section images: replace files in `/assets/images/` keeping the same filenames and aspect ratios.
- Open Graph hero: place a 1200x630 image at `/assets/og/hero-1200x630.jpg`.

## Deployment (Netlify)
Upload the entire folder to your repo. `_redirects`, `_headers`, `robots.txt`, and `sitemap.xml` are included.

## Notes
- WhatsApp reservation goes to `918015870354` with prefilled message "Hi, I'd like to reserve a table.".
- Mobile sticky bar shows Call / WhatsApp / Directions.
- All images include explicit `width`/`height` and `loading="lazy"` (except the hero).

