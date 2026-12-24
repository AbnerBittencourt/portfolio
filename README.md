# Abner Bittencourt Rocha, portfolio

This is the source of the personal site at https://abnerbittencourt.com.br: one static page in English, built with React 19, TypeScript and Vite, pre-rendered to plain HTML at build time. It is written for engineers who want to read, run or change it. Design rules live in [DESIGN.md](DESIGN.md). All page text lives in [src/content.ts](src/content.ts).

## Run, build and test

You need Node 22.12 or later and pnpm 11. The end-to-end tests and the image script also need Google Chrome installed, because they use it instead of downloading a browser.

| Command | What it does |
| --- | --- |
| `pnpm install` | Installs the dependencies. |
| `pnpm dev` | Starts the Vite dev server. The page is not pre-rendered in dev. |
| `pnpm build` | Writes the finished site to `dist/`. |
| `pnpm preview` | Serves `dist/` locally, without the headers from `public/_headers`. |
| `pnpm lint` and `pnpm typecheck` | Run ESLint and the TypeScript compiler. |
| `pnpm test` | Runs the unit tests (Vitest) for the dial, line, clock and career-bar math. |
| `pnpm test:e2e` | Builds, then runs the Playwright smoke tests against `dist/`. |
| `pnpm brand:images` | Regenerates `public/og-image.png` and `public/apple-touch-icon.png` from the ring component, `tokens.css` and `public/favicon.svg`. |

## How pre-rendering works

`pnpm build` runs three steps:

1. `vite build` bundles the client and emits `dist/index.html` and `dist/404.html`. Each file contains the placeholder `<!--app-html-->`.
2. `vite build --ssr` bundles `src/entry-server.tsx` into `dist-server/`.
3. `scripts/prerender.mjs` calls `renderToString` for each page, replaces the placeholder with the result and deletes `dist-server/`.

In the browser, `src/main.tsx` hydrates the home page. The 404 page loads no JavaScript.

The site has one page, no routing and no data to fetch, so a framework would add dependencies and configuration without adding a feature. The prerender script is 22 lines.

## Decisions worth knowing

**Security headers.** `public/_headers` sets a Content-Security-Policy that starts from `default-src 'none'` and allows only `'self'` for scripts, styles, connections, fonts and images, with no `unsafe-inline`. The built HTML therefore has no inline script, style tag or style attribute, and nothing loads from another host. Scripts may set styles through the DOM `style` object, which the policy allows. The same file sets `Strict-Transport-Security: max-age=31536000` (one year, without `includeSubDomains` or `preload`), `nosniff`, `Referrer-Policy: no-referrer`, a `Permissions-Policy` that turns off unused browser features, and immutable caching for the hashed files in `/assets/`.

**The tests run with those headers.** `e2e/server.mjs` serves `dist/` and applies the rules of `dist/_headers`, so a policy violation fails the tests.

**Few dependencies.** The only runtime dependencies are `react` and `react-dom`. The dial spring is in `src/use-dial.ts`, and the line vibration uses the Web Animations API in `src/section-line.ts`. Neither uses an animation library.

**Motion rules.**
- The dial writes its angle directly to the elements, without a React render per frame. Its stop also sets `data-area` on `<html>`, and `tokens.css` turns that into the accent color and background tint of the whole page.
- Each area has one scene inside the ring (`DialScene.tsx`, `scene.css`). It plays once when the area is chosen, then stops.
- Clicks and drags settle with a spring. Arrow keys, Home and End place the ring at its final angle at once.
- With `prefers-reduced-motion`, the dial changes instantly, each scene shows its last frame and the section lines do not vibrate.
- The lines never vibrate on page load or ordinary scrolling.
- The ring and the stops use `touch-action: pan-y`, so a vertical swipe scrolls the page and a horizontal drag turns the dial. A drag that the browser takes over ends with the dial settled on a stop.
- The ring never grows taller than the window. The text of the area is always under it.
- CSS chooses between "all four areas visible" and "one area at a time" with the `scripting` media feature, so the pre-rendered HTML has the same layout before and after hydration.

## Deployment

The site is hosted on Cloudflare Pages. Set the project's build command to `pnpm build` and its output directory to `dist`. Pages reads `_headers` and `404.html` from that directory, and serves `404.html` with status 404 for unknown paths. This repository contains no deployment script or CI configuration.
