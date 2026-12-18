# RIRI.DEV

Personal portfolio of **Jericho Balayog (Riri)**, a full-stack developer and security enthusiast.

**Live site:** https://riris-portfolio.vercel.app

## Features

- About, Experience, Projects and Contact sections with scroll animations
- Project filters (Full-stack, Frontend, Security & data) and a playable Memory Game demo
- Hidden terminal: press <kbd>~</kbd> or use the terminal button in the header
- Optional Matrix rain background, CRT overlay, custom cursor and sound effects
- Contact form sent through Formspree and protected by Cloudflare Turnstile
- Shareable links to each section, e.g. `/#projects`
- Respects the operating system's reduced-motion setting

## Tech stack

- [React 19](https://react.dev) + [Vite](https://vite.dev)
- [Tailwind CSS](https://tailwindcss.com) and plain CSS per section (`src/styles/`)
- [Framer Motion](https://motion.dev) and [GSAP](https://gsap.com) for animation
- Text and card effects adapted from [React Bits](https://reactbits.dev) (`src/components/reactbits/`)
- Hosted on [Vercel](https://vercel.com), with Vercel Web Analytics

## Getting started

```bash
npm install
npm run dev
```

Other scripts:

```bash
npm run build     # production build into dist/
npm run preview   # serve the production build locally
npm run lint      # oxlint
```

## Configuration

| Variable | Purpose |
| --- | --- |
| `VITE_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key for the contact form. Without it, Cloudflare's always-pass test key is used. |

The Turnstile **secret** key belongs in the Formspree form's CAPTCHA settings, not in this project.

## Editing content

- **Projects:** the `projects` array in `src/App.jsx` (title, category, description, tags, image, links). Images live in `public/` as WebP.
- **Experience:** the `experiences` array in `src/components/ExperienceSection.jsx`.
- **CV:** put your CV at `public/cv.pdf`. The "View my CV" links in the hero and Contact section point there.
- **Link preview image:** `public/og-image.jpg` (1200 × 630), referenced from `index.html`.
