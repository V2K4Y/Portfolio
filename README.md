# Vivek Kumar Yadav

Personal site for Vivek Kumar Yadav, full stack developer. The page is a static Vite build: biography, experience, the Payment Wallet Service, skills, education, and contact, taken from the CV.

## Stack

- Vite, React, and TypeScript
- Tailwind CSS for tokens, with the layout written as plain CSS
- Framer Motion for the hero entrance and theme icon
- Self-hosted Fraunces, Outfit, and IBM Plex Mono

`npm run build` writes the site to `dist`, which is what Netlify publishes.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
```

## Theme

The first paint follows `prefers-color-scheme`, then a saved choice in `localStorage`. An inline script in `index.html` sets the theme before React loads so the page does not flash.

Motion is skipped when `prefers-reduced-motion: reduce` is set. Scroll reveals use CSS scroll-driven animations where the browser supports them, and stay visible where it does not.
