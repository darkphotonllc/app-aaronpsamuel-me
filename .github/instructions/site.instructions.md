---
applyTo: "src/**/*.{ts,tsx,css}"
---

# Site changes

- Maintain the static, local-only site and the shared public data in
  `src/config/site.ts`; do not add network requests or collection of visitor
  data without an explicit decision and corresponding security review.
- Publish only personal facts the owner has confirmed.
- Preserve routes, mail links, document titles, route focus and hash navigation
  unless deliberately changing them.
- Keep semantic structure, keyboard access, visible focus, useful accessible
  names and responsive behavior. Decorative artwork and icons should not add
  noise to assistive technology.
- Match the existing near-black/amber styles and local assets; avoid external
  fonts or unsolicited redesigns. Consider contrast and reduced motion.
- Run lint, build and Playwright checks. Build before the preview-backed tests;
  update focused tests and documentation when observable behavior changes.
