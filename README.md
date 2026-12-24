# yarc.app

The website of [YARC Browser](https://github.com/yenebeb/yarc), the open-source Arc alternative. Astro renders static HTML, served by Vercel. No analytics, trackers or remote fonts.

## Run locally

Use Node.js 24.20+ and the pnpm version in `package.json`. No environment variables or YARC checkout needed.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Check a change

```sh
pnpm verify
pnpm exec playwright install chromium
pnpm test:e2e
```

`verify` runs lint, formatting, type checks, unit tests, the static build and checks on the generated pages. The Playwright tests start a local preview of that build. To use an installed Chromium instead, set `CHROME_BIN` to its executable path. To browse the build yourself, run `pnpm preview`.

## Edit the site

- Start at `src/pages/index.astro`. The home components live in `src/components/home/`. The tour, feature previews, dialogs and search run locally in `src/scripts/landing.ts`.
- Edit topics in `src/data/features.json` and homepage questions in `src/data/questions.json`. The last question includes the interactive AI example. It only switches screenshots. The page never connects to an AI service.
- For an interior page, use `src/components/Page.astro`. The comparison pages share `Versus.astro` and `src/lib/yarc-facts.js`. Set the canonical path to match the page. Add new routes and their `pageUpdated` date to `src/lib/site.ts` for navigation and the sitemap, then update `static/llms.txt`. The two legal pages keep their original .html URLs.
- For a picture on an interior page, use `src/components/Shot.astro`. In `static/media/` it needs `<name>.webp`, 2176 × 1376, and `<name>-small.webp`, 1360 × 860, for phones and plain screens. For a clip, use `Clip.astro`. It needs the same two sizes of `<name>.webm`, `<name>.mp4` and `<name>-poster.webp`. Add `wide` when it fills the page.
- When a picture gets a new name, add its old address to the redirects in `vercel.json`.
- For the four Harbour scenes, `src/data/frames.json` records positions in the browser's 1586 × 992 frame. `Harbour.astro` places the layers and `src/styles/harbour.css` adapts them to the viewport.

## Releases and publishing

The download pickers on the homepage, `/download` and `/arc-for-linux` link to the latest official release before JavaScript runs. They request the current public release on GitHub and only replace links for matching official installers. Update `src/lib/downloads.ts` and the tests together if filenames change.

The build fetches release notes for `/whats-new`. It falls back to non-bot change titles when the changelog is unavailable, or a link to GitHub when rate-limited. The existing daily workflow requests a rebuild using the repository's `VERCEL_DEPLOY_HOOK` secret. No token is required by the site.

Vercel runs `verify` and publishes `dist/`. Check the preview before merging. Changes to `main` publish to yarc.app.

## Credits

GPL-3.0-or-later, like YARC. The Harbour layers, icons and browser captures are from YARC. The tour uses the [46f08d2 build](https://github.com/yenebeb/yarc/commit/46f08d2) and fictional travel pages. DM Sans and Instrument Serif are served locally with their licenses in `static/fonts/`.

The Linux comparison uses the original app icons from [Stedding](https://github.com/ysalitrynskyi/stedding-browser/blob/v0.7.11/branding/public/svg/icon-tile-slate.svg), [Ardia](https://github.com/ardia-browser/ardia/blob/v0.2.52/apps/site/src/assets/app-icon.png), [Magnetite](https://github.com/magnetite-browser/magnetite/blob/v0.0.34/packaging/icons/magnetite.svg) and [Zen](https://github.com/zen-browser/desktop/blob/1.27.1b/docs/assets/zen-dark.svg) to identify each browser.
