@AGENTS.md

# Michael Samy's portfolio

One-page portfolio site for Michael Samy, a software engineer. Live at
https://michaelsamy.vercel.app.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript. Read the bundled docs in
  `node_modules/next/dist/docs/` before using a Next.js API; this version
  differs from older ones (e.g. `next/image` uses `preload`, not `priority`).
- Tailwind CSS v4. There is no `tailwind.config`: the theme lives in
  `src/app/globals.css` under `@theme` (`ink` #17305C navy, `muted`, `mist`,
  `cloud`, `haze`, `sky`, `azure`). Use these names, not raw hex, in classes.
- Font: Bricolage Grotesque via `next/font/google` in `src/app/layout.tsx`.

## Where things are

- **All text, projects and links are in `src/content/portfolio.ts`.** Content
  changes go there, not in components.
- `src/app/page.tsx` puts the page together: `Navbar`, `Header` (hero),
  `Projects`, `About`, `Contact`.
- `src/components/ui.tsx`: `Container` (1280px column), `SectionHeading`,
  `Button`, `externalLinkProps` (links starting with http(s) open in a new tab;
  use it for every outside link).
- `public/`: `hero-software.jpg` (free Unsplash photo behind the hero),
  `Michael_Samy_CV.pdf` (the "Download CV" button), and project screenshots go
  in `public/projects/`.

## How the page works

- **Navbar** (`Navbar.tsx`, client component): fixed to the top and 84px tall.
  It is see-through with white links over the hero and turns white with navy
  links once the page scrolls. Below 768px (`md`) the links move into a
  slide-in drawer. Because the bar is fixed, `Header` has `pt-[84px]` and
  `<html>` has `scroll-pt-[84px]`. Keep these three in step if the height changes.
- **Hero** (`Header.tsx` + `HeroBackground.tsx`): photo behind a navy
  gradient, white text. The name stays on one line from 1024px wide up.
- **Projects**: each project has `tools` (an array, shown as tags), `image`
  (`src` + `alt`; empty `src` shows the `placeholder` drawing from
  `ProjectDrawing.tsx`) and `liveSite`. The image is the project's only link,
  marked with an arrow badge; there are no "Code" or "Live site" text links.
- Smooth scrolling to sections, turned off when the visitor prefers reduced motion.

## Commands

```sh
npm run dev          # dev server, http://localhost:3000
npm run build        # production build; must pass before pushing
npx eslint src       # lint
npx tsc --noEmit     # type check
```

Check visual changes in a browser at 1440px and 390px wide before calling
them done.

## Deploying

The Vercel project `portfolio` is linked to the GitHub repo
`MichaelSamy10/portfolio`. **Every push to `main` deploys to production**
(https://michaelsamy.vercel.app) by itself; no Vercel CLI step is needed. After
pushing, confirm the deployment is READY and the live page shows the change.

Commit author: `Michael Samy <101044616+MichaelSamy10@users.noreply.github.com>`.

## Working with Michael

- Don't invent content about him: experience, projects, skills or links.
  Ask, or leave a `[bracket]` placeholder.
- Keep the existing `[bracket]` placeholders until he gives the real text.
- When he gives text in rough English, polish the grammar but keep the meaning.
- Commit, push or deploy only when he asks ("commit and push and deploy").
- Everything in the repo and on the site is public, including the CV, which
  has his phone number.
