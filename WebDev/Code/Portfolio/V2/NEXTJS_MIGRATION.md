# Next.js Migration

The portfolio has been converted from static HTML/CSS/JS to **Next.js 15** (App Router) with React and TypeScript.

## Run the app

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm start
```

## Project structure

- **`app/`** – App Router: `layout.tsx`, `page.tsx`, `globals.css`
- **`components/`** – React components (Loader, Hero, Works, Experience, Achievements, Contact, Footer, CustomCursor, ParticleCanvas, Carousel, Typewriter, FloatingDots)
- **`data/`** – Content: `works.ts`, `experience.ts`, `achievements.ts`, `achievementsSlides.tsx`
- **`public/assets/`** – Static assets (copy from original `assets/` if needed: `images/`, `icons/`, resume PDF)

## Assets

- Copy any missing images (e.g. `image.png`, `*.webp`, `contact-me.svg`) and `Moksh Resume.pdf` from your original `assets/` into `public/assets/` so paths like `/assets/images/image.png` and `/assets/Moksh Resume.pdf` work.
- Favicon: add `public/favicon.ico` or update `app/layout.tsx` metadata and link tag.

## What was preserved

- Loading screen (5s, progress, spinners)
- Custom cursor (23 circles, mix-blend-mode)
- Matter.js particle background (client-only, dynamic import)
- Hero with typewriter, SVG “M” animation, resume button, social links
- Works section with scroll animations and project data
- Experience and Achievements carousels (auto-play, pagination)
- Contact form (Netlify: `data-netlify="true"`, `name="contactme"`)
- Footer with animated logo
- Tailwind-based styling and scroll-driven animations in `globals.css`

## Optional: static export

To generate a static site (e.g. for Netlify/GitHub Pages), in `next.config.ts` set:

```ts
const nextConfig: NextConfig = {
  output: "export",
};
```

Then run `npm run build`. Output will be in `out/`. Note: Netlify Forms still work with static export if the form is present in the built HTML.
