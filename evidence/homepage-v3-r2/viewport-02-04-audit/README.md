# Viewports 02–04 consolidated narrative audit

Date: 2026-12-24  
Branch: `codex/homepage-v3-r2`  
Route: `/`  
Scope: asset remediation and read-only revalidation; no application code, production deployment, commit or push was performed.

## Controlling references

The latest Space pages were readable through the connected Space source:

- Home Website Storyboard R3.2 — `page_15ae91dca3e08191a5e6f9e52a507f24`
- ShiftBy Claims & Evidence Register R16 — `page_21df969830448191beac3f95404de55e`
- Governance Claims & Evidence Register R2 — `page_bfcaa87340208191a67a7c3d48d43bdd`
- Sitemap & Navigation — `page_4c712b15fb6881918adb71dc5af62d73`

## Executive recommendation

**CONSOLIDATED BUSINESS NARRATIVE ACCEPTED** for Viewports 02–04, subject to the separate Lighthouse performance issue below. Founder approval closes the remaining V03-01 and V04-02 semantic findings. No further visual or editorial changes are authorized.

These are bounded editorial/semantic issues, not a production outage. The implementation is otherwise suitable for a focused copy/visual clarification pass.

## Continuous narrative assessment

The sequence reads as:

1. **Enterprise problem:** years of investment exist, but relevant understanding can be fragmented as people and AI participate in execution.
2. **Business opportunity:** supported and applicable prior work can contribute to preservation, informed decisions and further questions; outcomes are explicitly qualified.
3. **Organizational approach:** three named capabilities are presented as the response to sustaining understanding through change, followed immediately by Governance by Design.

At desktop and mobile the DOM order is copy then illustration, the section transitions are natural, and no section is forced to `100vh`. The evidence screenshots show one continuous page rather than isolated cards.

## Claim and visual traceability

| Public wording / visual | Viewport | Supporting register IDs | Qualification present | Assessment |
|---|---|---|---|---|
| “An existing knowledge problem. A new urgency.” plus the paragraph about enterprise investment, AI participation and possible repeated work, poorly informed decisions and missed opportunities | 02 | SB-DOC-002, SB-DOC-009, SB-BV-001–005, SB-BV-024–027 | “can lead to”; no prevalence, metric or guarantee | Aligned. The SVG labels Research, Operations and Decisions as investment; People and AI agents are participants needing context, not causes. |
| “Preserve existing value. Develop further value.” plus “Potential business contributions, not guaranteed outcomes.” | 03 | SB-BV-005–009, SB-BV-024–027, SB-OM-001 | “Where supported and applicable”; “potential contributions, not guarantees” | Substantively aligned. The qualifier and conditional dotted branches are visible in both HTML and SVG. |
| “Sustain understanding as execution changes.” and the three-capability paragraph | 04 | SB-DOC-003–006, SB-DOC-005, SB-OM-001, SB-BAI-001, SB-HAI-001 | “complementary” is present in copy and alt text | **Aligned and accepted:** the later R3.2 Viewport 04 section specifies this copy. Founder review accepts the equal-status rows and collective outcome. |

## Findings by severity

### Closed reference issue — V04-01: storyboard precedence

**Evidence:** The later R3.2 section headed `Viewport 04 — Enterprise Understanding & Organizational Capabilities` specifies the current implementation strings in `app/page.tsx:97-103,120`. The earlier “Three capabilities. One enterprise outcome.” section is historical within the document.

**Disposition:** Closed as an implementation finding. The remaining action is document governance: mark the superseded section explicitly so retrieval does not select it as current.

### Medium — V04-02: visual hierarchy can imply containment or sequence

**Before:** The original V04 asset used a top-down branching spine from Enterprise Understanding to the capability rows.

**After:** The revised assets present three equal-status capability rows, add the “Complementary contributions” relationship label, and remove the branching spine. Browser CUA and Playwright screenshots show the hierarchy risk is materially reduced.

**Residual risk:** The Enterprise Understanding outcome box now appears below the capability rows. That is acceptable only if rendered review reads it as a collective outcome rather than a sequence.

**Disposition:** **Closed by founder approval.** The rendered equal-status rows and “Complementary contributions” relationship are accepted as non-hierarchical and non-sequential.

### Medium — V03-01: solid connectors may imply automatic transformation

**Before/after evidence:** The verified conditional-v3 files replaced both production V03 assets. Mobile SHA-256: 268200f88a1470356c7db37d7372419caeaee82d1b35a7ae5235f220fac9f10b; desktop SHA-256: ae5a8f83081c2619b162d34254b5a56814bf9c994f4f5014a5a3dec1a2b9e7eb. Browser fetches selected the new files at 390, 768 and 1440px; the SVG contains “Where supported and applicable”, “Potential contributions”, and dotted branches below the qualification.

**Risk:** The visual may be read as an automatic pipeline from records to outcomes, while SB-BV-005–009 require supported relationships, current applicability, evidence, testing and legitimate decisions.

**Disposition:** **Closed by founder approval.** The conditional connector and qualification are present in the production-named assets and rendered at mobile, tablet and desktop widths.

### Low — AUD-01: development toolbar is visible in CUA screenshots

**Evidence:** Browser CUA continuous scroll showed a black `N` control at the lower-left. It is not present in the page DOM (`position: fixed` query returned none) and is a Next.js development/preview overlay, not a homepage element.

**Impact:** It can obscure a few pixels of mobile content during review. It is not a production design defect, but screenshots should be captured with the overlay disabled or cropped out.

### Accepted / no issue

- V02 keeps its qualification (“can lead to”) and distinguishes participants from consequences in the SVG description.
- V03 keeps “Where supported and applicable” and “potential contributions, not guarantees” in both text and alt text.
- V04 uses the canonical capability names and includes the full “understand, decide, act, adapt and remain accountable through change” phrase in the SVG.
- No horizontal overflow was measured at 320, 375, 390, 440, 768, 1280, 1440 or 1920 CSS px.
- Consecutive section gaps were 0px; sections remain content-driven and enter Governance naturally.

## Responsive and layout evidence

See `measurements/responsive-measurements.json` and `screenshots/`.

- Header height: 73px at all measured sizes.
- Mobile gutters: 20px at 320/375/390; 22px at 440 for Viewport 04.
- Viewport 04 illustration width: 280px at 320, 335px at 375, 350px at 390, 396px at 440.
- Viewport 04 mobile CTA-to-illustration gap: 24px.
- Desktop section heights: approximately 749–770px for Viewport 04 at 1280–1920.
- 768px remains an intermediate two-column layout using the mobile SVG source; no overflow was found, but this breakpoint is worth a final tablet visual decision.

## Before/after asset evidence

- Before screenshots: `screenshots/home-390x844-continuous.png` and `screenshots/home-1440x900-continuous.png`.
- After screenshots: `screenshots/after-320x844.png`, `after-390x844.png`, `after-440x956.png`, `after-768x1024.png` and `after-1440x900.png`.
- Conditional-v3 revalidation screenshots: `screenshots/conditional-v3-390x844.png`, `conditional-v3-768x1024.png` and `conditional-v3-1440x900.png`.
- V04 changed to the supplied revised assets; the rendered CUA review shows equal-status capability rows and the neutral “Complementary contributions” label.
- V03 changed to the supplied conditional-v3 assets; the rendered before/after shows dotted branches after the qualification and preserves the approved value labels/icons.

## Accessibility, HTML and discoverability

- `npm run lint`: passed.
- `npm run typecheck`: passed.
- Chromium Playwright suite: **19 passed**.
- `npm run build`: passed; 27 static pages generated.
- Axe WCAG 2A/2AA run at 390×844 and 1440×900: no violations; two incomplete checks were reported by axe for the broader page (contrast heuristics on generated SVG/text and a governance-cue ARIA pattern), with no failure on the audited three sections. Lighthouse shared-preview accessibility: 100.
- Heading order is one H1 followed by H2 section headings; all three sections have labelled sections and meaningful image alternatives.
- Main links are server-rendered HTML, including `/capabilities`; the canonical metadata is present on the local build.
- Lighthouse on the shared preview: performance 100, accessibility 100, LCP 1.1s, CLS 0, TBT 0ms. SEO was 69 only because the preview is intentionally `noindex`; this is not a production SEO result.

### Remediation revalidation

- Supplied V03 conditional-v3 and V04 revised assets replaced the production filenames and were rendered at 320, 390, 440, 768 and 1440 CSS px.
- Browser CUA continuous scroll covered the hero, V02, V03, V04 and Governance transition. V04 now reads as three equal-status capability rows with “Complementary contributions”; V03 now uses dotted post-qualification branches.
- `npm run lint`: passed.
- `npm run typecheck`: passed.
- Chromium Playwright suite: **19 passed**.
- `npm run build`: passed; 27 static pages generated.
- Axe at 390×844, 768×1024 and 1440×900: no violations; the same two broader-page incomplete heuristics remain (`aria-prohibited-attr`, `color-contrast`).
- Three identical cold-load Lighthouse runs against the same local target produced performance scores 74, 84 and 82; median 82 (range 74–84), median LCP 1.06s, median TBT 721ms (range 640–1486ms), and CLS 0 in all runs. The spread explains why one local run reported 82; it is lab variability, not a direct comparison with the earlier shared-preview score of 100.

### Outstanding technical issue — Lighthouse performance

The three comparable local cold-load samples produced a median performance score of 82, with a 74–84 range and TBT ranging from 640ms to 1486ms. This remains a separate technical investigation item. It does not reopen the accepted business narrative or authorize further visual/editorial changes.

## Limitations

- Lighthouse could not be used against the bare preview hostname because Vercel returned its login surface; the shared preview URL was used instead. The shared preview’s intentional noindex explains the SEO score.
- No field/CrUX data was available; performance numbers are one lab run on the shared preview, not field evidence.
- Founder approval has closed the final V04 interpretation and V03-01 remediation findings. Lighthouse performance remains separately outstanding.

## Acceptance decision

**Accepted for Viewports 02–04.** V03-01, V04-01 and V04-02 are closed; AUD-01 remains accepted as preview-only. Lighthouse performance remains a separate outstanding technical issue. The approved copy, illustrations, layout and responsive behavior are frozen. No Viewport 05 work or production deployment is included.
