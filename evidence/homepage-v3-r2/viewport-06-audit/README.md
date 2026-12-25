# Viewport 06 — Introducing Inspiral

Implementation evidence for the Introducing Inspiral homepage section. Viewports 02–05 remain unchanged.

## Scope

- Placed Viewport 06 directly after `#governance` and moved the existing Focused Advisory section after it without changing that section's content or styling.
- Refined only Viewport 06 spacing: the desktop CTA now sits 32px after the final paragraph, and mobile uses a full-width section with 20px gutters, a 24px illustration-to-CTA gap and reduced vertical padding.
- Replaced the legacy inline Inspiral illustration and ContentStudio-specific CTA with the original locally hosted Inspiral Organizational Memory SVG.
- Preserved `#inspiral-in-practice` and used the approved live HTML copy and `https://inspiral.dev/` destination.
- Kept Inspiral framed as ShiftBy's technology backbone and a working architectural reference, not a commercial software product.
- Kept `PERF-02–04` open as a separate technical issue.

## Source asset verification

Source: `https://inspiral.dev/_astro/organizational-memory-master.Bg9l3c63.svg`

| Property | Verified value |
| --- | --- |
| HTTP response | `200 image/svg+xml` |
| Local asset | `public/images/shiftby-viewport06-inspiral.svg` |
| Dimensions | `726 × 614` |
| ViewBox | `755 215 726 614` |
| Byte size | `11,862` |
| SHA-256 | `4d5c360950c32b06311e442a1d3250e9eea5fa6a9d16cf5d1b62d3cd163daed8` |

The SVG parses successfully. It contains no scripts, external images, external font URLs or active content; its gradients and filter references are internal to the SVG. The original palette, proportions, labels and relationships are preserved.

## Rendered checks

Playwright measured the section at 320×844, 375×667, 390×844, 440×956, 768×1024, 1440×900 and 1920×1080. The local asset was selected at every width, the section sequence was `Viewport 05 → Viewport 06 → Focused Advisory`, and no horizontal overflow occurred. Screenshots in `screenshots/` are captured from the local development build.

At 320px, 390px and 440px, the source artwork's smaller labels remain visible and readable at the rendered scale; they are compact at 320px but not clipped. No crop, distortion or alternate artwork was introduced. The CTA follows the illustration in document order and continues below the initial viewport where the section's natural content height requires scrolling.

## Narrative review

- Viewport 02 establishes the enterprise knowledge problem.
- Viewport 03 establishes potential business value.
- Viewport 04 introduces the three organizational capabilities.
- Viewport 05 differentiates their architectural expression.
- Viewport 06 provides the credibility moment: ShiftBy has developed a working architecture applying selected aspects of those capabilities.

The copy does not claim complete realization, guaranteed accuracy, enterprise-scale effectiveness, commercial adoption or production readiness for arbitrary workloads.

## Remaining issue

`PERF-02–04` remains a separate open technical issue and is not closed by this implementation.
