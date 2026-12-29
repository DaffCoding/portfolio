# Portfolio V2 validation

Date: 2026-12-29 (America/New_York)

The release candidate preserves the approved design and includes the
post-review formatting, CSS cleanup, and illustration caption refinements.

## Checks performed

| Check | Result |
| --- | --- |
| Source structure | One main landmark, one h1, ordered heading levels, unique IDs, valid local anchor and ARIA ID references, referenced local assets present. HTML parsed successfully with lxml (not formal HTML conformance validation). |
| Content preservation | Headings, link destinations/text and image paths match the approved preview. Preview-only footer copy and robots metadata were removed for the repository release. |
| JavaScript | `node --check js/main.js` passed. |
| Desktop visual review | Chromium at approximately 1348 CSS px; hero and project cards reviewed, preserving portrait, colors and layout. |
| Responsive layout | Nominal iframe widths 320, 390, 624, 768, 879, 880, 1024, 1280 and 1440px; no horizontal content overflow. Available content widths excluded the scrollbar. |
| Illustration captions | All four captions are below the artwork at all nine tested widths. |
| Skip navigation | Keyboard activation focused main-content. |
| Mobile keyboard navigation | At 390px, Enter and Space opened the menu; Tab focused Projects with a visible outline; Escape closed the menu and returned focus; Enter on Projects closed the menu and focused the target section. |
| Progressive enhancement | At nominal 320px, a sandboxed frame disallowing scripts retained visible navigation without horizontal overflow. |
| Text contrast | 30 distinct visible-text/solid-background combinations met their applicable sampled AA contrast thresholds; minimum 5.28:1. Translucent and gradient cases, hover states and non-text contrast were not exhaustively measured. |
| Reduced motion | CSS includes a reduced-motion media query; preference behavior was inspected in source, not independently tested in the final browser session. |
| Console | No application errors captured in the final desktop browser log sample; browser extension and deliberate no-script sandbox messages excluded. |
| Image | Optimized 800 × 1200 WebP, 97,706 bytes, loaded in browser. Original JPEG retained. |
| External source destinations | PomoDaff, Pushwork-Layout, portfolio and CodeWars were verified as accessible public GitHub repositories. Contact links match the original portfolio. LinkedIn/mailto final behavior was not tested. |

Selected text contrast ratios: muted on mist 5.28:1; muted on ivory 5.56:1;
champagne on navy 8.49:1; ivory on navy 14.39:1.

## Limitations and follow-up

These are targeted checks, not a complete WCAG 2.2 AA conformance audit.
Manual screen-reader testing, real 200% and 400% zoom testing, cross-browser
and physical-device testing, formal HTML validation, exhaustive keyboard
paths and Core Web Vitals measurements remain follow-up tasks.
Project graphics are intentional illustrations, not verified screenshots
or working demos; no résumé download has been added.

Release review should confirm final public content and accessible external
destinations. The original assets and license remain in the repository.
