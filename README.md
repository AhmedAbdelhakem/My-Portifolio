# Ahmed Abdelhakeem, portfolio

"One developer. Every layer." A one-page portfolio that shows the layers of a product
(phone app, interface, API, database, cloud) and the products I built across them.

Live: https://ahmed-abdelhakeem.kesug.com (primary) and https://my-portifolio-umber-eight.vercel.app

## Stack

React 19, Vite 7, Tailwind CSS 4, self-hosted Archivo and Inter variable fonts. The 3D layer stack is plain CSS 3D.
The page is prerendered at build time, so the full content is in the first HTML response.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` | Client build, SSR build, prerender into `dist/index.html`, then the content test |
| `npm run preview` | Serve `dist/` locally |
| `npm run lint` | ESLint, no warnings allowed |
| `npm test` | Content test against the last build |
| `npm run sync` | Refresh `src/content/cv-snapshot.json` and the CV PDF from the CV source folders next to this repo |

## Content

All copy lives in `src/content/site.js`. Every number on the page must appear in `src/content/cv-snapshot.json`
(or in `src/content/figures.js` with the parts it sums), and `tests/content.test.mjs` fails the build otherwise.

## Releasing

Vercel deploys `main`. kesug is uploaded by hand: see `docs/release-kesug.md`.
The design for this version is in `docs/designs/portfolio-v4-phase1.md`.
