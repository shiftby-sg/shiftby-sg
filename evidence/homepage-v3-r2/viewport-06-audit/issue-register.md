# Viewport 06 issue register

| ID | Finding | Disposition | Evidence |
| --- | --- | --- | --- |
| V06-01 | Focused Advisory appeared between Viewport 05 and the Inspiral credibility moment. | Closed | DOM order and rendered screenshots show `#governance → #inspiral-in-practice → #services`. |
| V06-02 | Legacy Inspiral copy, inline illustration and ContentStudio CTA did not match the approved contract. | Closed | Exact approved eyebrow, H2, H3, two supporting paragraphs, local original SVG and `https://inspiral.dev/` CTA render in the section. |
| V06-03 | Original Inspiral SVG required source and safety verification before local hosting. | Closed | HTTP 200, XML parse, dimensions, byte size, SHA-256 and dependency checks recorded in `README.md`. |
| V06-04 | Detailed original artwork may be compact at narrow mobile widths. | Accepted with evidence | 320px screenshot shows the complete undistorted artwork; labels remain present but compact. No artwork modification was made. |
| V06-05 | Desktop CTA was farther from the supporting copy than intended and mobile inherited nested gutters. | Closed | Desktop copy-to-CTA gap measures 32px; mobile section uses 20px gutters, full available SVG width and a 24px illustration-to-CTA gap at 320/390/440px. |
| PERF-02–04 | Lighthouse performance variance from earlier preview measurements. | Open, separate technical issue | Not altered by Viewport 06 implementation. |
