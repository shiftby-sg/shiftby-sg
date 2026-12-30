# ShiftBy Lighthouse audit

Date: 30 December 2026  
Scope: `https://shiftby.sg`  
Coverage: 40 routes discovered from the live sitemap  
Mode: Lighthouse mobile preset, one run per route  
Status: Read-only audit. No website changes were made.

## Executive result

The live site is healthy overall. The average category scores across all 40 routes were:

| Category | Average | Lowest route score |
| --- | ---: | ---: |
| Performance | 97 | 93 |
| Accessibility | 99 | 98 |
| Best practices | 100 | 100 |
| SEO | 100 | 91 |

All 40 routes had zero cumulative layout shift in this run. Total blocking time was effectively zero across the site. The slowest measured Largest Contentful Paint was 3.1 seconds on Organizational Memory.

## Routes needing the most attention

| Route | Performance | Accessibility | SEO | Main signal |
| --- | ---: | ---: | ---: | --- |
| `/capabilities/bounded-ai` | 93 | 100 | 100 | LCP/FCP 2.6s; oversized evidence image |
| `/capabilities/organizational-memory` | 93 | 100 | 100 | LCP 3.1s; lazy-loaded LCP illustration; TTFB 630ms |
| `/insights/investigations-in-context-drift` | 93 | 100 | 100 | LCP/FCP 2.6s |
| `/insights/reviewing-past-decisions` | 93 | 98 | 100 | LCP/FCP 2.6s; heading order |
| `/ai-in-practice` | 94 | 100 | 100 | LCP/FCP 2.5s |
| `/doctrine` | 94 | 100 | 100 | LCP/FCP 2.5s |
| `/how-shiftby-uses-openai` | 94 | 100 | 100 | LCP/FCP 2.5s |
| `/insights` | 99 | 98 | 91 | Missing meta description; heading order |

## Confirmed findings and remediation plan

### P1 — Fix semantic accessibility issues

**Evidence**

- `capabilities/human-ai-accountability`: two evidence buttons have visible labels that do not match their accessible names.
- `how-shiftby-uses-openai`: the same Lighthouse rule is triggered once.
- 19 insight article pages report a heading-order issue. The article context rail uses an `h3` while the page has not established the intervening heading level.

**Remediation**

1. Make each evidence button's accessible name include its visible status text, or move the visible status into a labelled relationship that matches the button name.
2. Change context-rail labels from heading elements to styled text, or establish the correct heading hierarchy without changing the visual design.
3. Re-run Lighthouse accessibility and keyboard checks on the affected templates.

**Acceptance**

- No `label-content-name-mismatch` findings.
- No `heading-order` findings on the insights index or article pages.
- Visible wording remains unchanged.

### P1 — Restore the missing Insights meta description

**Evidence**

`/insights` is the only route with a Lighthouse SEO score below 100. Lighthouse reports that the document has no meta description.

**Remediation**

Add a concise description to the Insights page metadata. Keep it aligned with the page's existing purpose and avoid adding unsupported claims.

**Acceptance**

`/insights` reports a meta description and returns to SEO 100 in the follow-up audit.

### P2 — Remove the repeated host redirect

**Evidence**

All 40 runs include a redirect from `https://shiftby.sg/...` to `https://www.shiftby.sg/...`. Lighthouse estimates roughly 0.77–1.11 seconds of wasted time per route.

**Remediation**

Choose one canonical public host and make the other host redirect directly to it. Update canonical URLs, sitemap URLs and internal absolute URLs to use that host consistently.

**Acceptance**

The canonical URL loads in one request and Lighthouse no longer reports a redirect opportunity for internal routes.

### P2 — Improve LCP image discovery and responsive image sizing

**Evidence**

- Organizational Memory: Lighthouse identifies the first illustration as the LCP resource, but it is lazy-loaded and lacks a high-priority hint. LCP measured 3.1s.
- Bounded AI: the source-grounding screenshot downloads 1750×1180 for a much smaller rendered area. Estimated waste: 111 KiB.
- Organizational Memory: two screenshots have substantial unused bytes at their rendered sizes. Estimated waste: 204 KiB.
- Governance, Human–AI Accountability and How ShiftBy uses OpenAI also report smaller image-sizing opportunities.

**Remediation**

1. Mark only the above-the-fold LCP illustration as eager and high priority.
2. Add accurate `sizes` values and responsive width variants for evidence screenshots.
3. Keep enlarged-view sources high resolution, while using smaller display sources in the page flow.
4. Recheck the WebP files after responsive sizing. Do not replace approved illustrations.

**Acceptance**

- LCP illustration is discoverable without lazy loading.
- Evidence images download close to their rendered size.
- Enlarged views retain the full-resolution source and remain readable.

### P2 — Reduce shared JavaScript and CSS overhead

**Evidence**

Lighthouse reports approximately 20 KiB of unused JavaScript on 38 routes and unused CSS on Business Value and Capabilities. These are shared-template findings rather than page-copy issues.

**Remediation**

Inspect shared bundles and route-level client components. Keep interactive evidence viewers client-side, but avoid loading page-specific interaction code on routes that do not use it.

**Acceptance**

The shared bundle is smaller without removing navigation, enlarged evidence views or required interactions.

### Optional — Improve `llms.txt`

**Evidence**

All 40 runs report that `llms.txt` does not appear to contain links. Lighthouse's check is based on the llms.txt convention, not on ordinary search SEO.

**Remediation**

Review whether ShiftBy wants to support the convention. If yes, add a clear H1 and useful links to the canonical public pages. If the file is intentionally minimal, record this as an accepted exception rather than changing page content solely to satisfy the audit.

## Remediation applied locally

- Evidence controls now expose their visible status and action text to assistive technology.
- Insights context labels and article cards now follow a valid heading sequence.
- Insights now retains its meta description after hydration; a local Lighthouse SEO check returns 100.
- Canonical URL fallback, sitemap URLs and structured metadata now use `https://www.shiftby.sg`.
- The Organizational Memory LCP illustration is prioritized, and key evidence previews use responsive image sizing.
- `llms.txt` remains intentionally deferred.

Post-fix verification on `https://www.shiftby.sg` completed 40/40 routes: Performance average 100% (minimum 97%), Accessibility 100% (minimum 100%), SEO average 100% (minimum 92%), and Best Practices 100% (minimum 100%). No remaining `label-content-name-mismatch`, `heading-order`, or `meta-description` findings were reported. The protected preview was not used as the Lighthouse target.

## What is already working well

- Best-practices score: 100 on every route.
- SEO score: 100 on 39 of 40 routes.
- Accessibility score: 100 on 31 of 40 routes and 98 on the remaining article/template routes.
- CLS: 0 across all 40 runs.
- TBT: effectively 0 across the site.
- The recent WebP conversion is reflected in the live deployment, but responsive sizing can still reduce some downloads further.

## Recommended order of work

1. Fix accessible names and heading hierarchy.
2. Add the Insights meta description.
3. Resolve the canonical host redirect.
4. Prioritize and resize LCP and evidence images.
5. Review shared JavaScript and CSS loading.
6. Decide whether `llms.txt` should be expanded.
7. Re-run all 40 Lighthouse routes and compare the report.

## Limitations

This is one Lighthouse mobile run per route on the live site. Scores vary with network and server conditions. The report does not establish field Core Web Vitals, search rankings, traffic or conversion impact. Desktop Lighthouse runs and real-user monitoring would be a separate follow-up if needed.
