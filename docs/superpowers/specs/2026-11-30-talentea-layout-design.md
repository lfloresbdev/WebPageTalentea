# Talentea responsive layout — design

## Intent
Improve section alignment and spacing on the Talentea landing page so the content feels balanced at desktop and mobile sizes. The user selected **A · Retícula fluida** in the visual comparison.

## Goals
- Replace scattered large offsets and 1920px landscape zooming with fluid, centered content widths and a consistent section-spacing rhythm.
- Make the page reflow intentionally: two-column hero and about sections on desktop, four-column metrics and vacancies where space allows, and compact one-/two-column layouts on mobile.
- Keep the WhatsApp and phone actions available on mobile as a fixed bottom bar, including near the footer, without covering content; reserve safe-area and footer clearance.
- Remove the **Proceso** section from the rendered page and remove the **Valores** grid from Misión/Visión.

## Non-goals / anti-goals
- Do not replace Talentea’s brand colors, typography, imagery, or established visual identity.
- Do not rewrite factual copy, alter form behavior, remove mission/vision, or change unrelated navigation and section content.
- Do not delete the currently untracked Proceso component files; only stop rendering that section.
- Do not add dependencies or preserve desktop coordinates through more hard-coded translations.
- Do not mask horizontal overflow with `overflow-x: hidden` or `clip` on `html`/`body`; make the overflowing layout fit.

## Approaches considered
- **A · Retícula fluida — selected.** Shared max-width containers, consistent gutters and vertical rhythm, content-led desktop grids, and compact mobile reflow. This addresses the observed overflow and spacing differences while preserving the current brand.
- **B · Editorial por bloques — not selected.** A more expressive blue hero, overlapping metrics, and alternating section backgrounds. It adds visual contrast but introduces more layout variation than needed for the spacing problem.

## Design direction
- Remove the page-wide landscape `zoom` behavior and replace it with responsive sizing/layout rules.
- Use a shared content width (approximately 72rem) with fluid side gutters. Align hero, section headings, cards, testimonial content, registration form, and footer to that system rather than positioning them with large viewport-relative translations.
- Desktop: hero and “Nosotros” use balanced two-column layouts; metrics remain in one row; vacancy cards align to a four-column grid; Misión and Visión sit as paired text blocks. Let sections size to content instead of fixed minimum heights where possible.
- Tablet and mobile: stack primary content in reading order; show metrics as a 2×2 grid; use a compact two-column vacancy grid when each card remains readable, collapsing to one column on narrow screens.
- On mobile, display WhatsApp and call actions as equal, readable controls in a fixed bottom dock with left/right/bottom safe-area padding and reserved page/footer space. Add scroll padding for focused content. Keep both actions reachable while the footer is visible. Preserve desktop contact behavior and avoid covering the footer.

## Constraints and implementation scope
- Work from the current uncommitted project state; preserve unrelated user changes in `src/App.jsx`, `src/components/layout/MisionVision/MisionVision.jsx`, and other modified files.
- Likely touch the app composition, global layout scaling/styles, hero, about, vacancies, testimonials, mission/vision, registration/footer spacing, and floating widgets. Exact file edits belong in the implementation plan.
- Keep DOM and keyboard reading order aligned with the visual order. Maintain visible focus, usable mobile tap targets, and existing reduced-motion behavior.
- Verify at desktop, tablet, 390px mobile, and a narrow 320px viewport; check horizontal overflow, widget/footer overlap, section spacing, and that Proceso/Valores are absent while Misión/Visión remain.
