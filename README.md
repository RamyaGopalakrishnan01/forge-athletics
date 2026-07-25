# FORGE ATHLETICS — Premium Gym & Fitness Website (Demo)

A production-ready, single-page demo website for a fictional premium gym brand,
**FORGE ATHLETICS**, built by **Parallel Insights** as a portfolio/client-pitch project.

> This is a demonstration website created for portfolio purposes. No backend,
> authentication, or real payment/booking system is included.

## Tech Stack

- React 19 + Vite
- Tailwind CSS 3
- Framer Motion (animations, scroll reveals, parallax hero)
- lucide-react (icon set)
- Plain JavaScript (no TypeScript)
- No backend, no auth, no database

## Project Structure

```
forge-athletics/
├── public/
│   ├── favicon.svg
│   └── _redirects            # Netlify SPA redirect rule
├── src/
│   ├── components/           # Reusable UI: Navbar, Footer, Reveal, Loader, etc.
│   ├── sections/              # One file per page section (Hero, About, Programs...)
│   ├── data/siteData.js       # All site copy, images, plans, trainers, FAQs in one place
│   ├── hooks/useCountUp.js    # Animated number counter hook
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── netlify.toml
└── package.json
```

## Sections Included

Hero · About (mission/vision/stats) · Programs · Membership Plans ·
Trainers · Success Stories (before/after) · Gallery (masonry) ·
Testimonials (auto-slide) · FAQ (accordion) · Contact (form + map placeholder
+ WhatsApp) · Footer

## Editing Content

Almost everything — copy, prices, trainer names, image URLs, FAQs — lives in
**`src/data/siteData.js`**. Update that one file to reskin the site for a
different gym without touching component code.

Images are royalty-free Unsplash URLs. Replace them with your own hosted
images before a real launch (Unsplash hotlinking is fine for a demo but not
recommended for production).

The contact form in `src/sections/Contact.jsx` is UI-only (no backend). Wire
it to **Netlify Forms**, Formspree, or your own API before going live — see
the note in that file.

## Running Locally

Requires Node.js 18+ and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open the printed local URL (usually http://localhost:5173)
```

## Building for Production

```bash
npm run build
```

This generates a static `dist/` folder — the exact folder you deploy to Netlify.

To preview the production build locally before deploying:

```bash
npm run preview
```

## Manual Netlify Deployment

You said you'll deploy manually, so here are both ways to do it:

### Option A — Drag & Drop (fastest)

1. Run `npm run build` locally to generate the `dist/` folder.
2. Go to [app.netlify.com](https://app.netlify.com) → **Sites** → drag the `dist/` folder
   onto the "Drag and drop your site output folder here" area.
3. Netlify instantly deploys it and gives you a live `.netlify.app` URL.
4. (Optional) Rename the site or attach a custom domain from Site settings.

### Option B — Connect a Git Repository (recommended for updates)

1. Push this project to a GitHub/GitLab/Bitbucket repo.
2. In Netlify: **Add new site → Import an existing project** → pick the repo.
3. Netlify will read `netlify.toml` automatically and set:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Click **Deploy site**. Every future push to the connected branch redeploys automatically.

The included `public/_redirects` file (and `netlify.toml`) already handle
single-page-app routing, so refreshing on any anchor section works correctly.

## Accessibility & Performance Notes

- Respects `prefers-reduced-motion` (animations shortened/disabled automatically).
- Visible keyboard focus states (`focus-ring` utility) on all interactive elements.
- Semantic headings, alt text on every image, labelled form fields.
- Single production JS bundle, lazy-loaded fonts, no runtime backend calls — fast to load on Netlify's CDN.

## Credits

Design & development: **Parallel Insights** — demo build only, not a real
gym. All trainer names, member quotes, and business details are fictional.
