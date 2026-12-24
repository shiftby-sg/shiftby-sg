# ShiftBy homepage v3 R2 evidence

Generated from the development worktree on 24 December 2026.

## Rendered evidence

- `screenshots/home-320x844.png`
- `screenshots/home-375x667.png`
- `screenshots/home-390x844.png`
- `screenshots/home-440x956.png`
- `screenshots/home-768x1024.png`
- `screenshots/home-1440x900.png`
- `screenshots/home-1920x1080.png`
- `screenshots/mobile-navigation-open.png`

The screenshots cover the requested viewport sizes and the open mobile-navigation state. They are local rendered evidence, not participant comprehension testing.

## Lighthouse evidence

`lighthouse/summary.json` contains three cold-load runs for the mobile profile and three for the desktop profile. The individual JSON reports retain the Lighthouse version, fetch time, audit settings and raw audit results.

Environment: local Next.js production server (`next start`), Chromium headless, Lighthouse 13.8.0. Lab results do not represent field INP or real-user performance.

## Validation

- `npm run lint`
- `npm run typecheck`
- `npm run build`
- `npm run test:resources` — 13 passed
- `npm run test:e2e` — 57 passed across Chromium, WebKit and Firefox
