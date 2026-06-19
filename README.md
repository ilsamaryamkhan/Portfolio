# Ilsa Maryam — Portfolio

A cream editorial portfolio with a 3D sculpted hero, scroll-driven marquee,
character-reveal text, and sticky-stacking project cards.
Built with Vite + React + TypeScript + Tailwind + Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

## Before you deploy — set your repo name

Open `vite.config.ts` and set `base` to match your GitHub repo name:

```ts
base: "/YOUR-REPO-NAME/",
```

If your repo is `https://github.com/ilsamaryamkhan/portfolio`, keep the
default `base: "/portfolio/"`. If you name it `ilsamaryamkhan.github.io`,
set `base: "/"` instead.

## Deploy to GitHub Pages

1. Create a GitHub repo and push this folder to the `main` branch.
2. In the repo: Settings -> Pages -> Build and deployment -> Source -> GitHub Actions.
3. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and
   deploys automatically, live at `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`.

## Add your real project links

Open `src/data/content.ts` and replace each project's `repo: "#"` with the
real GitHub URL. Everything else is already wired.

## Swap images

- Hero bust: `public/images/hero/bust.png` (transparent PNG)
- Project cards: `public/images/projects/`
- Marquee: `public/images/marquee/`

Keep the same filenames, or update paths in `src/data/content.ts`.
