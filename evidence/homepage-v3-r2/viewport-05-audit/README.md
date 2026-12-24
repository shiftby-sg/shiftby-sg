# Viewport 05 — Capabilities in Practice

Implementation evidence for the revised Capabilities in Practice homepage section. Viewports 02–04 remain unchanged.

## Scope

- Replaced the standalone Governance by Design viewport with the supplied capabilities-in-practice responsive SVG assets.
- Updated the public copy to `Capabilities in Practice`, `Beyond retrieval and generation.`, `Governance by Design`, and `Qualified knowledge, bounded AI execution and accountable decisions.`
- Omitted the section CTA because ShiftBy has no dedicated `/governance` route and a self-link would be misleading. The existing footer `/#governance` anchor remains intact.
- Preserved the `#governance` anchor and kept the shared `KnowledgeIllustration` component unchanged.
- Retained the previous governance artwork for possible future use on a dedicated Governance page.

## Asset verification

| Asset | SHA-256 |
| --- | --- |
| `public/images/shiftby-viewport05-capabilities-mobile-v2.svg` | `b34a98c3f41a434f340b18a621f80ee4f2dcd25cbdca1a99e0a3b1fc9ee1f363` |
| `public/images/shiftby-viewport05-capabilities-desktop-v2.svg` | `88e059c74b4a47929613633abea06fed03697bdc7ae2f225c3962543a4f51d1d` |
| `public/images/shiftby-viewport05-capabilities-narrow-v2.svg` | `71b13e0beaf527caf5e753ff2bd69cb1e2d3fc501e949649e287b28ec1e9c2b4` |

All three files match the supplied assets byte-for-byte. The narrow asset is selected through 359px, the normal mobile asset from 360px through 900px, and the desktop asset from 901px upward.

## Rendered checks

The responsive asset selection, exact copy, H2/H3 structure, no-CTA decision, no horizontal overflow, and no browser errors were checked at 320×844, 375×844, 390×844, 440×956, 768×1024, 1440×900 and 1920×1080. Screenshots in `screenshots/` are captured from the local development build.

## Remaining issue

The previously tracked Lighthouse performance variance (PERF-02–04) remains a separate technical issue and was not changed by this section implementation.
