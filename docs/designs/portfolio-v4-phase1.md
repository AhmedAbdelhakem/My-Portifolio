# Portfolio rebuild, phase 1: "One developer. Every layer."

*   **Author:** Ahmed Abdelhakeem
*   **Status:** Approved, in implementation on `feat/portfolio-v4-phase1`
*   **Date:** 2027-01-01
*   **Predecessor:** concepts brief kept outside the repo at `D:\Work\egm-portfolio\concepts_brief.md` (decisions D1–D5, mechanical choices M-a to M-h)

--------------------------------------------------------------------------------

## Overview

Rebuild the portfolio site in the repo `D:\Work\My-Portifolio` (GitHub `AhmedAbdelhakem/My-Portifolio`) from scratch as one static page that implements the approved design v4, "One developer. Every layer." The site stays on React 19 and Vite 7. A build step prerenders the page to plain HTML. The content comes from a trimmed snapshot of the CV data that a local sync script writes into the repo, and a CI test checks the site's numbers against that snapshot. The page offers the Full-Stack CV as a PDF download. It deploys automatically to Vercel and, by a manual upload, to `ahmed-abdelhakeem.kesug.com`, which stays the URL on job applications.

This is phase 1 of 2. Phase 2 (a three.js version of the layer stack, scroll-driven motion, smooth scrolling) is not built here, but phase 1 fixes the seams phase 2 will plug into, so phase 2 adds code instead of rewriting it.

## The Problem

Ahmed is job hunting now. The current site has three problems:

1. It looks like a template, and it does not show what sets him apart: he builds every layer of a product alone (phone app, web interface, API, database, cloud).
2. Its content is out of date and does not match his CV. A recruiter who compares the two sees different numbers.
3. One application (Bask Health) is on hold until the new site is live, and new applications keep coming, so each week without the new site costs him chances.

Ahmed's long-term goal is a site good enough to be listed on awwwards.com. That bar (a 3D scene, scroll choreography, a jury score of 6.5/10 or more) needs more time than phase 1 can take. So the work is split: phase 1 ships the approved design, with a CSS 3D stack and light motion, as soon as it meets the quality bar below. Phase 2 raises it to the Awwwards level later.

The repo today: React 19, Vite 7, Tailwind 4, GSAP 3 and `@gsap/react` are installed. There are no tests (`npm test` only echoes), no `lint` script (an ESLint config exists), and CI only runs `npm ci` and `npm run build` on Node 20 and 22. `node_modules` is committed to git (4,628 of 4,651 tracked files) and there is no `.gitignore`. Vercel deploys every push to `main` straight to production.

## Goals

Phase 1 is done when all of these hold:

*   **G1. The design is built.** The page has the sections of design v4, in order: nav; hero with the interactive variable-font name; the five-layer stack with its layer list; the numbers band; "How my stack grew"; "Four products I built" with a smaller-projects list; the contact block with footer. The wording changes in M-h apply.
*   **G2. It works on phones.** At 390 px width nothing overflows sideways and every section follows the phone rules in the brief (B3, adopted by M-d). Ahmed approves the phone layout on the Vercel preview as a separate step.
*   **G3. Lighthouse.** A mobile Lighthouse run scores 90 or more in each of Performance, Accessibility, Best Practices and SEO: before the merge on the production build served locally (`vite preview`), and after the merge on the Vercel production URL. (Vercel adds `X-Robots-Tag: noindex` to every preview deployment, which would fail the SEO check for a reason unrelated to the page: [Vercel KB](https://vercel.com/kb/guide/are-vercel-preview-deployment-indexed-by-search-engines).)
*   **G4. Browsers.** The page works at 390 px and 1440 px in current Chrome, Firefox and Safari with no errors in the console. Ahmed checks Safari on his own device.
*   **G5. Keyboard and motion.** Every link and control, including the layer rows, is reachable and usable by keyboard and by tap. When the device asks for reduced motion, the pointer and tilt effects and all transitions stop.
*   **G6. The content matches the CV.** Every number on the page equals a value in the committed snapshot, or a rounded-down sum of snapshot values whose formula is written next to it (M-a). A CI test fails the build if a number on the page differs from the snapshot. Facts that are not numbers (product names, client name, job titles) are checked by hand in the PR review; the test does not cover them.
*   **G7. The CV download works.** A "Download CV (PDF)" link in the hero and in the contact block downloads the current Full-Stack CV, military line included (D1), from the site's own domain.
*   **G8. Mychat has real screenshots.** The Mychat card shows 2 or 3 screenshots taken from Ahmed's local Mychat with test data only. Ahmed sees every image before it enters the repo. No real customer name, phone number or message text appears (D4).
*   **G9. Both hosts serve it.** The same build works at the root of Vercel and at the root of kesug. Releasing to kesug is a written, repeatable procedure (D5).
*   **G10. Phase 2 can plug in.** The stack is one component with a fixed interface, fed by one list of layers; the section IDs are fixed; one shared check decides whether motion is allowed. Phase 2 can replace the stack component and add scroll motion without changing the content, the layout of other sections, or the data.
*   **G11. Safe delivery.** The work lands through a branch and a pull request. CI must pass, and it runs the build, ESLint and the content test. Ahmed approves the Vercel preview before the merge to `main`.

## Non-Goals

*   **NG1. Phase 2 features:** no three.js, React Three Fiber, scroll-driven animation, smooth scrolling (Lenis) or Motion library in phase 1.
*   **NG2. More pages:** no per-project case-study pages, no blog, no second language. One page only.
*   **NG3. Employer images:** no screenshots, photos or video of the three INSITE OOH products or of any other employer work.
*   **NG4. A custom domain:** the site stays on the two current URLs.
*   **NG5. A CMS or backend:** no server, no forms that post data, no analytics that need a cookie banner.
*   **NG6. Automatic sync with Ahmed's disk:** CI cannot read `D:\Work\02-portfolio`. If the CV changes and the sync script is not run, the site falls behind, and no check catches it (accepted in D3).
*   **NG7. Automated kesug deploys:** the kesug host has no deploy API, so each kesug release stays a manual upload.
*   **NG8. Fixing the kesug bot check:** the free host sends non-JavaScript clients a cookie check. Phase 1 accepts this (D5) and does not try to work around it.
*   **NG9. Changing the CV files:** the CV layout and `build.js` stay as they are. The only CV-side change is adding the 1,754-commit and 91-PR figures and their source to `portfolio.json` (M-a).

## Open Questions

*   None open at this point. The brief's 13 questions were answered in D1–D5 or decided in M-a to M-h.

## Critical User Journeys (CUJs)

### CUJ 1: A recruiter opens the link from an application on a phone

*   **Given**: A recruiter taps `ahmed-abdelhakeem.kesug.com` in an application, on a phone about 390 px wide, in a browser that runs JavaScript.
*   **When**: The page loads and they scroll to the end.
*   **Then**: The free host's cookie check passes in the background and the page appears. Text and layout are in the first HTML response (prerendered), so the content shows before any script runs. Nothing scrolls sideways. They can read every section and tap "Download CV (PDF)".

### CUJ 2: A hiring manager explores the layers on a laptop

*   **Given**: A desktop browser at 1440 px with a mouse.
*   **When**: They move the pointer over the name, then hover or click the "API" row in the layer list.
*   **Then**: The name's letters change weight and width under the pointer without shifting the layout. The API plate lifts and turns blue, and the API row shows as selected. The same works with Tab and Enter or Space on the rows.

### CUJ 3: A visitor who asked for reduced motion

*   **Given**: The operating system has "reduce motion" turned on.
*   **When**: The visitor moves the pointer and selects layers.
*   **Then**: The name stays still, the stack does not tilt, and plates change color without animating. Selection still works.

### CUJ 4: Ahmed updates his CV

*   **Given**: Ahmed edits `D:\Work\02-portfolio\portfolio.json` and rebuilds the CV with `build.js`.
*   **When**: He prints the Full-Stack PDF again with headless Chrome (the CV build does not make PDFs), runs `npm run sync` in the repo, commits the changed snapshot and PDF, and opens a pull request.
*   **Then**: CI rebuilds the site and the content test passes only if every number on the page can be found in the new snapshot. After merge, Vercel updates. He runs the kesug release procedure to update kesug.

## Technical Plan (Architecture)

### Shape of the build

The site stays a React 19 single-page app built by Vite 7, with one addition: after the normal client build, a second Vite build compiles a server entry, and a small Node script renders the app to HTML and writes it into `dist/index.html`. In the browser, React then attaches to that HTML (`hydrateRoot`) instead of drawing it from nothing. This follows Vite's documented pre-rendering pattern ("pre-render these routes into static HTML using the same logic as production SSR", [Vite SSR guide, Pre-Rendering / SSG](https://vite.dev/guide/ssr.html#pre-rendering-ssg), and its [demo pre-render script](https://github.com/vitejs/vite-plugin-vue/blob/main/playground/ssr-vue/prerender.js)). For the rendering call it uses React's `prerenderToNodeStream`, which React's docs name as the Node.js replacement for `renderToString` in static site generation ([renderToString: migrating to a static prerender](https://react.dev/reference/react-dom/server/renderToString#migrating-from-rendertostring-to-a-static-prerender-on-the-server), [prerenderToNodeStream](https://react.dev/reference/react-dom/static/prerenderToNodeStream), [hydrateRoot](https://react.dev/reference/react-dom/client/hydrateRoot)). It needs no new dependency: Vite and `react-dom` already provide both parts.

The result is a folder of static files (`dist/`) with the full page text in `index.html`. Both hosts serve it from their root, so Vite's default `base: '/'` works for both.

```text
 Ahmed's disk (not in git)                       Repo (git)                                   Hosts
 ─────────────────────────                       ──────────                                   ─────
 02-portfolio/portfolio.json ──┐
                               ├─ npm run sync ─▶ src/content/cv-snapshot.json ─┐
 03-cv/..._Full_Stack_..._CV.pdf┘   (local only) ▶ public/..._Full_Stack_..._CV.pdf
                                                                                  │
 src/content/site.js (copy written for the site; numbers come from the snapshot) │
 src/components/* ───────────────────────────────────────────────────────────────┤
                                                                                  ▼
                                                  npm run build
                                                   1. vite build            → dist/ (JS, CSS, fonts, images)
                                                   2. vite build --ssr      → dist-ssr/entry-server.js
                                                   3. node scripts/prerender.mjs → dist/index.html with page HTML
                                                                                  │
                                                  npm test (node:test)            │
                                                   reads dist/index.html + snapshot; fails on an untraceable number
                                                                                  │
                                           push / PR ─▶ GitHub Actions: lint, build, test
                                           merge to main ─────────────────────────────▶ Vercel (automatic)
                                           Ahmed: release procedure ──────────────────▶ kesug /htdocs (manual upload of dist/)
```

### Content: snapshot, site copy, and the check

*   **Snapshot.** `scripts/sync-content.mjs` runs only on Ahmed's machine. It reads `portfolio.json` and writes `src/content/cv-snapshot.json` using an allow-list: the `person` block; the `m` and `f` variant summaries and skills; the two INSITE OOH experience entries with only the projects and bullets tagged `m` or `f`; `freelance`, `personal`, `education`, `languages`; and a new `site_facts` block (M-a). Anything not on the list, such as the military entry or the `i` (IT Support) variant, never enters the snapshot, so a new field added to the CV later cannot leak by accident. The script also copies the Full-Stack PDF to `public/Ahmed_Abdelhakeem_Full_Stack_Developer_CV.pdf`. `build.js` reads only named keys (`variants`, `person`, `experience`, `freelance`, `personal`, `education`, `languages`), so the new `site_facts` key does not change the CV output.
*   **Site copy.** `src/content/site.js` holds the words written for the site (hero line, layer names and tools, story paragraphs, card texts) and pulls every figure from the snapshot instead of typing it. Each derived figure (only "5,000+" today) is computed in code from snapshot values, with the formula next to it.
*   **One list of layers.** `site.js` exports one ordered list: `{ id, name, tools }` for Phone, Interface, API, Database, Cloud. The stack, the layer list, the story glyphs and the project glyphs all read this list and refer to layers by `id`.
*   **The check.** `tests/content.test.mjs` uses Node's built-in test runner (`node --test`, no dependency). It reads the prerendered `dist/index.html`, strips tags to visible text, and collects every number token (such as `1,754`, `2,200+`, `17`, `2026`, `8.4`). Each token must appear in the snapshot's text, or in the list of derived figures exported by `site.js`. It also asserts that the snapshot contains no "Military" text and no `i`-only entry, and that the PDF link in the HTML points to a file that exists in `dist/`.

### Page structure and components

One page, with fixed section IDs that phase 2 will also use: `top`, `layers`, `story`, `work`, `contact`. The outline is one `h1` (the name), one `h2` per section, `h3` per card. Components under `src/components/`:

| Component | Job | Notes |
| --- | --- | --- |
| `Nav` | Brand, four section links, "Download CV (PDF)" on wide screens, "Open to new roles" status | Links wrap on phones; no hamburger (M-d). |
| `Hero` / `HeroName` | The name and the intro line with buttons (see work, CV, email) | Pointer effect described below. |
| `LayersSection` | Heading, text, the layer list as buttons, and the stack | Holds the selected layer `id` in state. |
| `LayerStack` | Draws the five plates for a given selected `id` | **The phase-2 seam.** Props: `layers`, `selectedId`, `motionAllowed`. Phase 2 swaps in a three.js component with the same props. |
| `Numbers` | The dark band of four figures | 2×2 on phones. |
| `Story` | The three years with their layer glyphs | One column on phones. |
| `Work` / `ProjectCard` / `LayerGlyph` | Four equal cards and the smaller-projects list | Only the Mychat card has screenshots (D4). |
| `Contact` | Email, links, CV download, short timeline, footer | |

### Motion and pointer effects

*   **One motion check.** `src/lib/useMotionAllowed.js` returns `false` when `(prefers-reduced-motion: reduce)` matches or while prerendering, and listens for changes. Every effect reads it. CSS also has a `prefers-reduced-motion` block that turns transitions off.
*   **No React state on every mouse move.** The hero name and the stack tilt update through `requestAnimationFrame` and write straight to the elements' style (font variation settings per letter, a CSS variable for the tilt). React state changes only on discrete events, such as selecting a layer.
*   **Name effect without layout shift.** The effect runs only on devices with a fine pointer (`(hover: hover) and (pointer: fine)`). Each line of the name does not wrap, and its size is set so the line still fits when the letters under the pointer reach their widest. Phones show a static name using the font's narrower width axis, as the v3 phone mock did.
*   **Stack.** CSS 3D transforms as in the mock. The stack's size follows its container through one CSS variable, so it fits at 390 px.

### Styling, fonts, images

*   **Styling.** Tailwind CSS 4, already installed, with the v4 colors as theme tokens. The old components, styles and the two video files in `src/assets/` are deleted.
*   **Fonts.** Self-hosted from npm: `@fontsource-variable/archivo` (its `wdth.css` carries both the width and weight axes) and `@fontsource-variable/inter`. This removes the connection to Google's servers before the first text paint, and the font files get hashed names and long caching through Vite. The hero font is preloaded.
*   **Mychat screenshots.** Captured from Ahmed's local Mychat with test data, checked by Ahmed, converted to WebP at two widths, stored in `src/assets/mychat/`, and shown with fixed `width` and `height` and `loading="lazy"` (they are below the first screen).
*   **Dependencies.** Added: the two font packages. Removed: `gsap` and `@gsap/react` (unused in phase 1; phase 2 adds them back). Unchanged: React, Vite, Tailwind, ESLint, the React Compiler plugin.

### Metadata and SEO

`index.html` keeps its existing `lang="en"` and gets a title, a meta description, `theme-color`, Open Graph type, title and description, a favicon, and no canonical link and no `og:url` (D5: the page is served from two hosts). No robots.txt is needed for phase 1.

### CI and delivery

*   `package.json` scripts: `lint` (`eslint .`), `build` (the three steps above), `test` (`node --test tests/`), `sync` (the local sync script), `preview`.
*   GitHub Actions runs `npm ci`, `npm run lint` and `npm run build` on Node 22 and 24. The content test runs at the end of `npm run build`, so the Vercel build enforces it too. Node 20 reached end of life in April 2026.
*   The first commit on the branch removes the tracked `node_modules` from git and adds `.gitignore` (`node_modules`, `dist`, `dist-ssr`).
*   All work is on one branch with one pull request. Vercel builds a preview for the PR; Ahmed approves it (desktop, then phone as its own step) before merge.
*   kesug release: `docs/release-kesug.md` lists the steps: build locally, open the host's file manager at `/htdocs`, delete the old site files, upload the contents of `dist/`, open the site in a browser and check the CV download.

## Alternatives Considered

### Alternative A: Full Awwwards-level site in one go (three.js, scroll motion) before going live

*   **Pros**: One build, no phase seam to maintain; the first version recruiters see is the best one.
*   **Cons**: At least two weeks before anything is live, while an application (Bask Health) waits and new ones arrive.
*   **Reason for Rejection**: Rejected by author: ship a simpler phase 1 first, then build phase 2 on top of it.

### Alternative B: Plain HTML, CSS and JavaScript with Vite, no React

*   **Pros**: The smallest and fastest page; content is in the HTML without a prerender step; fewer moving parts.
*   **Cons**: Interactions are hand-written against the DOM; if phase 2 wants React libraries (React Three Fiber, `motion/react`), the page has to be rewritten.
*   **Reason for Rejection**: Rejected by author: keep React 19 + Vite so phase 2 can use React Three Fiber and `motion/react` (D2). The prerender step recovers the content-in-HTML benefit.

### Alternative C: Astro with React islands

*   **Pros**: Static HTML by default with React only where needed; good fit for a content page.
*   **Cons**: A new framework in the repo; moves the build and the existing tooling (React Compiler plugin) to a different setup.
*   **Reason for Rejection**: Rejected by author in favor of React + Vite (D2).

### Alternative D: A prerender library (Vike, vite-react-ssg) instead of a small script

*   **Pros**: Handles routes, head tags and hydration for you.
*   **Cons**: A dependency and its configuration for a single page, where Vite's documented pattern needs one short script and no new package.
*   **Reason for Rejection**: Rejected by author: one page does not justify a framework-level dependency; the Vite pattern covers it with existing packages.

### Alternative E: Content written by hand in the repo, checked by a PR checklist

*   **Pros**: Least work; no sync script.
*   **Cons**: Nothing catches a number that drifts from the CV; the check depends on someone remembering it.
*   **Reason for Rejection**: Rejected by author: use a synced snapshot and a CI test (D3).

### Alternative F: Commit an unedited copy of `portfolio.json`, or import it into the bundle

*   **Pros**: No trimming logic; one file.
*   **Cons**: Publishes the military entry and the IT Support variant in the public repo and in the JavaScript bundle (Vite keeps the whole `experience` array once any part is used), which breaks the rule that military service is not on the portfolio.
*   **Reason for Rejection**: Rejected by author: it leaks content that must not be on the site; the allow-list snapshot avoids it.

### Alternative G: Leave Mychat screenshots to phase 2

*   **Pros**: Phase 1 ships sooner; zero risk of customer data in images; all four cards keep equal visual weight.
*   **Cons**: A visitor sees no real product, only descriptions.
*   **Reason for Rejection**: Rejected by author: include 2 or 3 screenshots from local test data in phase 1 (D4).

### Alternative H: Make the Vercel URL the primary one

*   **Pros**: Link previews, crawlers and applicant-tracking link checkers see the page directly; no bot check.
*   **Cons**: A long generated name; every place that already lists the kesug URL would need updating.
*   **Reason for Rejection**: Rejected by author: kesug stays primary (D5); the bot-check risk is accepted.

### Alternative I: Google Fonts from Google's servers

*   **Pros**: No packages; Google serves subsets.
*   **Cons**: An extra connection to another origin before the hero text can paint in its font, which costs load time on phones, and no control over caching.
*   **Reason for Rejection**: Rejected by author: self-host the two variable fonts from npm to protect the Lighthouse goal (G3).

### Alternative J: A hamburger menu on phones (as in the v3 phone mock)

*   **Pros**: A tidier top bar.
*   **Cons**: Needs focus trapping, Escape handling and an open or closed state to be accessible; four short links fit when wrapped.
*   **Reason for Rejection**: Rejected by author: wrapped links, no hamburger (M-d).

--------------------------------------------------------------------------------

## Non-Functional Requirements

*   **Privacy.** The snapshot is built from an allow-list and the content test asserts it holds no military or IT-variant text. Mychat images hold test data only and Ahmed checks each one before commit. No analytics, cookies or third-party requests from the page (fonts are self-hosted).
*   **Secrets.** None are needed. No `.env` file is created or read.
*   **Performance.** Content is in the first HTML response; the only render-blocking asset is one CSS file; fonts are self-hosted with `font-display: swap` and not preloaded. Screenshots are lazy-loaded WebP with fixed dimensions. Pointer effects run in `requestAnimationFrame` without React re-renders.
*   **Rollout and rollback.** Vercel keeps every production deployment; rolling back is "Promote to production" on the previous deployment in the Vercel dashboard, or a revert commit on `main`. On kesug, the previous site is a re-upload of the last good `dist/` (the release procedure keeps a zip of it before deleting).

## Risks and Mitigations

| Risk | Mitigation |
| --- | --- |
| A number on the page drifts from the CV | `tests/content.test.mjs` fails the build; it was proven to fail on a changed digit and on inserted military text |
| kesug serves a half-uploaded site | Release order in `docs/release-kesug.md`: zip a backup, upload assets first, `index.html` last, then delete stale files |
| kesug is behind Vercel after a merge | The release procedure is a checklist step of every content PR; a later option is a redirect from kesug to Vercel (Ahmed decides) |
| Private data in Mychat screenshots | Test data only, every image shown to Ahmed before commit |
| Vercel previews are `noindex` and skew Lighthouse SEO | Lighthouse runs on local `vite preview` and on production only |
| A direct push to `main` skips CI | Branch protection on `main` (a GitHub setting Ahmed turns on) |

## Detailed Implementation Plan

Work happens in `D:\Work\My-Portifolio` on the branch `feat/portfolio-v4-phase1`, one pull request into `main`. The content test is written before the page (test first), so it fails until the page shows only traceable numbers. Commit order: (1) repo hygiene, (2) sync script and snapshot, (3) prerender pipeline with a placeholder page and the content test, (4) the sections, (5) Mychat images, (6) CI, docs.

### Target Files to Create/Modify

#### Outside the repo

##### 1. `D:\Work\02-portfolio\portfolio.json` (Modify)

*   **Type / Scope**: CV data source (not in git).
*   **Proposed Changes**: Add a top-level `site_facts` object: `{"commits_2025_2026": "1,754", "prs_merged_2026": "91", "source": "GitHub API, default branches, public and private repos; see profile.md:49"}`. No other change. `build.js` reads only named keys, so the CVs do not change; this is confirmed by rebuilding the CVs and comparing the DOCX `document.xml` before and after.

#### Repo hygiene

##### 2. `.gitignore` (Create)

*   **Type / Scope**: Git config.
*   **Proposed Changes**: Ignore `node_modules/`, `dist/`, `dist-ssr/`, `.DS_Store`. Together with `git rm -r --cached node_modules` this removes 4,628 tracked dependency files from the repo (they stay on disk).

##### 3. `src/.DS_Store` (Delete)

*   **Type / Scope**: Stray macOS file tracked in git.
*   **Proposed Changes**: Remove from git.

#### Content

##### 4. `scripts/sync-content.mjs` (Create)

*   **Type / Scope**: Local Node script, run as `npm run sync`.
*   **Proposed Changes**: Reads `portfolio.json` from the path in `CV_DATA` or the default `../02-portfolio/portfolio.json` relative to the repo; reads the PDF from `CV_PDF` or the default `../03-cv/Ahmed_Abdelhakeem_Full_Stack_Developer_CV.pdf`. Exits with an error naming the missing file if either is absent. Writes `src/content/cv-snapshot.json` with the allow-listed fields only (see Technical Plan), keeping only projects and bullets whose `v` contains `m` or `f`, and copies the PDF to `public/`. Prints what it wrote.

##### 5. `src/content/cv-snapshot.json` (Create, generated)

*   **Type / Scope**: Committed data file written by the sync script; never edited by hand.
*   **Proposed Changes**: The trimmed CV facts the site uses.

##### 6. `public/Ahmed_Abdelhakeem_Full_Stack_Developer_CV.pdf` (Create, generated)

*   **Type / Scope**: Static file copied by the sync script; served at the site root.
*   **Proposed Changes**: The current Full-Stack CV (military line included, D1).

##### 7. `src/content/site.js` (Create)

*   **Type / Scope**: Content module.
*   **Proposed Changes**: Exports `layers` (the one ordered list `{ id, name, tools }`), `hero`, `story` (three entries with `year`, `title`, `text`, `layerIds`), `products` (four entries with `title`, `meta`, `text`, `stat`, `statLabel`, `layerIds`, optional `href` and `images`), `moreWork`, `contact`, and `derivedFigures` (each `{ value, formula }`, today only the tests total). Every figure is read from `cv-snapshot.json`; texts follow design v4 with the M-h wording.

#### Build and prerender

##### 8. `index.html` (Modify)

*   **Type / Scope**: HTML template.
*   **Proposed Changes**: Remove the Google Fonts links and `class="bg-black"`. Add meta description, `theme-color` `#F5F4EF`, Open Graph title, description and URL (`https://ahmed-abdelhakeem.kesug.com/`). Put `<!--app-html-->` inside `#root` for the prerender script. No canonical link (D5).

##### 9. `src/main.jsx` (Modify)

*   **Type / Scope**: Client entry.
*   **Proposed Changes**: Import the two font CSS files and `index.css`; call `hydrateRoot(document.getElementById('root'), <StrictMode><App /></StrictMode>)` instead of `createRoot(...).render`.

##### 10. `src/entry-server.jsx` (Create)

*   **Type / Scope**: Server entry for the prerender build.
*   **Proposed Changes**: `export async function render()` that runs `prerenderToNodeStream(<StrictMode><App /></StrictMode>)` from `react-dom/static`, collects the stream into a string and returns it.

##### 11. `scripts/prerender.mjs` (Create)

*   **Type / Scope**: Node build script.
*   **Proposed Changes**: Reads `dist/index.html`, imports `dist-ssr/entry-server.js`, calls `render()`, replaces `<!--app-html-->` with the result, writes `dist/index.html`, deletes `dist-ssr/`. Fails the build if the placeholder is missing or the rendered HTML is empty.

##### 12. `package.json` and `package-lock.json` (Modify)

*   **Type / Scope**: Scripts and dependencies.
*   **Proposed Changes**: Scripts: `dev` (`vite`), `build` (`vite build && vite build --ssr src/entry-server.jsx --outDir dist-ssr && node scripts/prerender.mjs`), `preview` (`vite preview`), `lint` (`eslint .`), `test` (`node --test tests/`), `sync` (`node scripts/sync-content.mjs`). Add `@fontsource-variable/archivo` and `@fontsource-variable/inter`. Remove `gsap` and `@gsap/react`. Lockfile regenerated by `npm install`.

##### 13. `vite.config.js` (Unchanged)

*   **Type / Scope**: Build config.
*   **Proposed Changes**: None. The SSR build is selected by the CLI flag in the `build` script; `base` stays `/`.

##### 14. `eslint.config.js` (Modify)

*   **Type / Scope**: Lint config.
*   **Proposed Changes**: Add `dist-ssr` to the ignores. Add a block for `scripts/**/*.mjs` and `tests/**/*.mjs` with Node globals.

#### Page

##### 15. `src/App.jsx` (Modify, rewritten)

*   **Type / Scope**: Page root.
*   **Proposed Changes**: Renders `Nav`, then `main` with `Hero`, `LayersSection`, `Numbers`, `Story`, `Work`, then `Contact` as the footer area. No Preloader.

##### 16. `src/index.css` (Modify, rewritten)

*   **Type / Scope**: Global styles.
*   **Proposed Changes**: `@import "tailwindcss"`; a `@theme` block with the v4 colors (`--color-paper #F5F4EF`, `--color-ink #111210`, `--color-muted #5E5C55`, `--color-line #DAD7CE`, `--color-accent #2740FF`) and the two font families with fallback stacks; the 3D stack styles; a `prefers-reduced-motion: reduce` block that sets transitions and animations to none; visible focus styles.

##### 17. `src/lib/useMotionAllowed.js` (Create)

*   **Type / Scope**: React hook.
*   **Proposed Changes**: `useSyncExternalStore` over `matchMedia('(prefers-reduced-motion: reduce)')`; the server snapshot is `false` so prerendered HTML and first hydration match.

##### 18. `src/components/Nav.jsx` (Create)

*   **Type / Scope**: Component.
*   **Proposed Changes**: Brand link to `#top`; links to `#layers`, `#story`, `#work`, `#contact`; CV download link (shown from the `md` breakpoint up; the hero and contact keep it on phones); status dot with "Open to new roles". Sticky, links wrap on narrow screens.

##### 19. `src/components/Hero.jsx` and `src/components/HeroName.jsx` (Create)

*   **Type / Scope**: Components.
*   **Proposed Changes**: `HeroName` renders the `h1` with an `aria-label` of the full name and each letter in an `aria-hidden` span. When `useMotionAllowed()` is true and `(hover: hover) and (pointer: fine)` matches, a pointer listener schedules one `requestAnimationFrame` that sets each letter's `font-variation-settings` from the pointer distance (the mock's formula). On leave, letters return to rest. Font size is chosen so each line fits at the widest letter state. `Hero` adds the intro line and the three buttons (see how, Download CV (PDF), Email me).

##### 20. `src/components/LayersSection.jsx` (Create)

*   **Type / Scope**: Component.
*   **Proposed Changes**: Holds `selectedId` (default `api`). Renders the heading, text and the layer list as `button` elements with `aria-pressed`; hover, focus and click all select. Renders `LayerStack`.

##### 21. `src/components/LayerStack.jsx` (Create)

*   **Type / Scope**: Component; the phase-2 seam.
*   **Proposed Changes**: Props `{ layers, selectedId, motionAllowed }`. Draws the five plates and the blue line with CSS 3D, selected plate lifted and blue. Decorative (`aria-hidden`), because the list carries the same information. When motion is allowed, a pointer listener on its box sets a tilt CSS variable in `requestAnimationFrame`. Size follows the container via one CSS variable.

##### 22. `src/components/Numbers.jsx`, `Story.jsx`, `Work.jsx`, `ProjectCard.jsx`, `LayerGlyph.jsx`, `Contact.jsx` (Create)

*   **Type / Scope**: Components.
*   **Proposed Changes**: Render the sections from `site.js` as in design v4, with fluid grids (`minmax(min(340px,100%),1fr)` and `minmax(min(520px,100%),1fr)`), 2×2 numbers on phones, glyphs built from `layers` and `layerIds`. `ProjectCard` shows images only when `images` is set (Mychat) and a link only when `href` is set, so cards without a link do not look clickable. `Contact` has the email, LinkedIn, GitHub, WhatsApp, the CV link, the short timeline (no military entry) and the footer.

##### 23. `src/assets/mychat/*.webp` (Create)

*   **Type / Scope**: Images.
*   **Proposed Changes**: 2 or 3 screenshots from Ahmed's local Mychat with test data, each at about 800 and 1600 px wide, approved by Ahmed before commit.

##### 24. `src/components/About.jsx`, `Experience.jsx`, `Footer.jsx`, `Hero.jsx` (old), `Navbar.jsx`, `Preloader.jsx`, `Projects.jsx`, `src/constants/index.js`, `src/assets/3d-liquid-magic-sphere.mp4`, `src/assets/Welcome.webm` (Delete)

*   **Type / Scope**: Old site.
*   **Proposed Changes**: Removed; replaced by the components above. The 31 MB video leaves the repo.

#### Tests, CI, docs

##### 25. `tests/content.test.mjs` (Create)

*   **Type / Scope**: Node built-in test.
*   **Proposed Changes**: Reads `dist/index.html` (fails with "run npm run build first" if missing) and `src/content/cv-snapshot.json`. Cases: every number token in the visible text is found in the snapshot text or in `derivedFigures`; the snapshot contains no "Military" and no `i`-only entry; every local `src` and `href` in the HTML (CV PDF, images, scripts, styles) exists under `dist/`; the page has exactly one `h1` and the five section IDs.

##### 26. `.github/workflows/node.js.yml` (Modify)

*   **Type / Scope**: CI.
*   **Proposed Changes**: Node matrix `22.x`, `24.x`. Steps: `npm ci`, `npm run lint`, `npm run build`, `npm test`.

##### 27. `docs/release-kesug.md` (Create)

*   **Type / Scope**: Procedure.
*   **Proposed Changes**: Steps for a kesug release: `npm ci && npm run build`; in the host's file manager at `/htdocs`, download a zip of the current files as a backup; delete the old site files; upload the contents of `dist/`; open the site in a normal browser and check that the page, the images and the CV download work.

##### 28. `README.md` (Modify, rewritten)

*   **Type / Scope**: Docs.
*   **Proposed Changes**: What the site is, the scripts, how content flows (edit CV, rebuild CV, `npm run sync`, PR), where it deploys, and a link to the kesug procedure. No emoji headings.

##### 29. `.gitattributes`, `LICENSE` (Unchanged)

### Verification Plan

*   **Compilation/Build**: `npm run build` exits 0 and `dist/index.html` contains the page text (for example "One developer." and "1,754").
*   **Unit Tests**: `npm test` passes. To prove the test bites, temporarily change one figure in `site.js` to an untraceable number, confirm the test fails, then restore it.
*   **Static Analysis & Linting**: `npm run lint` passes with no warnings.
*   **Hydration**: `npm run preview`, open the page in Chrome; the console shows no errors and no hydration mismatch warnings.
*   **Lighthouse**: mobile Lighthouse on `vite preview` (before merge) and on the Vercel production URL (after merge): 90+ in all four categories (G3).
*   **Layout**: screenshots at 390 px and 1440 px in Chrome; at 390 px `document.documentElement.scrollWidth` equals the viewport width. Firefox checked at both widths. Safari checked by Ahmed on his device (G4).
*   **Keyboard and motion**: Tab through the page; every control gets a visible focus ring; layer rows select with Enter and Space. With reduced motion emulated in DevTools, the name and the stack do not move (G5).
*   **Content**: the content test plus a manual read of every section against the Full-Stack and Flutter CVs (G6).
*   **Download**: the CV link downloads the PDF from the same origin on the preview and on production (G7).
*   **Images**: Ahmed approves each Mychat screenshot before commit (G8).
*   **Hosts**: after merge, Vercel production shows the new page; after Ahmed's kesug upload, the kesug URL shows it in a normal browser (G9).
*   **CV files unchanged**: after adding `site_facts`, rebuild the CVs and confirm each DOCX `document.xml` is byte-identical to before.
*   **CI**: the pull request's GitHub Actions run passes on Node 22 and 24, and Vercel's preview build succeeds (G11).

--------------------------------------------------------------------------------

*Drafted with EGM*
