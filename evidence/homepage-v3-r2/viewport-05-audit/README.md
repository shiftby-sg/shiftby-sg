# Viewport 05 — Governance by Design

Implementation evidence for the Governance by Design homepage section. Viewports 02–04 remain unchanged.

## Scope

- Replaced the legacy governance illustration and cue row with the supplied responsive SVG assets.
- Updated the public copy to the accepted Storyboard R3.2 wording.
- Omitted the section CTA because ShiftBy has no dedicated `/governance` route and a self-link would be misleading. The existing footer `/#governance` anchor remains intact.
- Preserved the `#governance` anchor and kept the shared `KnowledgeIllustration` component unchanged.

## Asset verification

| Asset | SHA-256 |
| --- | --- |
| `public/images/shiftby-viewport05-mobile.svg` | `d9b7ec8a84a3d77071a9754852f4c9690152997281675fe81d5189ee77ff5850` |
| `public/images/shiftby-viewport05-desktop.svg` | `c6e6ada9334f1200fbf2bdb77acedc56a55c6138fdc5be8edba373e1ee513f0f` |

Both files match the supplied assets byte-for-byte and contain the approved four equal-status architecture responsibilities plus the explicit cross-cutting Risk, Compliance & Assurance treatment.

## Rendered checks

The responsive asset selection, exact copy, no-CTA decision, no horizontal overflow, and no browser errors were checked at 320×844, 390×844, 440×956, 768×1024 and 1440×900. The mobile asset is selected through 900px; the desktop asset is selected at 1440px. Screenshots in `screenshots/` are captured from the local development build.

## Remaining issue

The previously tracked Lighthouse performance variance (PERF-02–04) remains a separate technical issue and was not changed by this section implementation.
