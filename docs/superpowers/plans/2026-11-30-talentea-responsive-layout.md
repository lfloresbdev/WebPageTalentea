# Talentea Responsive Layout Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement the selected Retícula fluida design for Talentea across desktop and mobile, remove Proceso and Valores from the rendered page, and keep mobile contact actions available without obscuring content.

**Architecture:** Keep the existing React/Tailwind structure and brand assets; replace viewport-positioned offsets and the 1920px landscape zoom with bounded, fluid section layouts. Use existing components and CSS utilities rather than adding a new layout system or dependencies. The contact widget remains a single component with a mobile dock presentation and the existing desktop behavior.

**Tech Stack:** React 19, Vite, Tailwind CSS 4, existing `agent-browser` dev dependency.

**Spec:** `docs/superpowers/specs/2026-11-30-talentea-layout-design.md`

## Global Constraints

- Do not replace Talentea’s brand colors, typography, imagery, or established visual identity.
- Do not rewrite factual copy, alter form behavior, remove mission/vision, or change unrelated navigation and section content.
- Do not delete the currently untracked Proceso component files; only stop rendering that section.
- Do not add dependencies or preserve desktop coordinates through more hard-coded translations.
- Do not mask horizontal overflow with `overflow-x: hidden` or `clip` on `html`/`body`; make the overflowing layout fit.
- Use shared content width of approximately `72rem` with fluid side gutters.
- Show metrics in a mobile 2×2 grid; keep vacancy cards in two columns only when readable, collapsing to one column on narrow screens.
- Keep DOM and keyboard reading order aligned with visual order, preserve visible focus and usable mobile tap targets, and retain reduced-motion behavior.

## Review Focus

- **320px viewport and long labels:** ensure headings, CTAs, and vacancy cards wrap without horizontal page overflow; verify the vacancy grid can collapse to one column.
- **Landscape desktop without global zoom:** verify header, hero, and every section fit at 1440px and 1920px without relying on hidden overflow.
- **Mobile contact dock at the footer:** verify both actions remain visible and footer text/links have clearance above the dock, including safe-area padding.
- **Tablet/intermediate widths:** verify two-column sections and card grids reflow before their content becomes cramped at 768px.
- **Section removal and navigation:** verify Proceso and Valores are absent while Misión, Visión, existing navigation anchors, and form links continue to work.

---

### Task 1: Replace fixed desktop scaling and align the upper-page layout

**Files:**
- Modify: `src/App.jsx`
- Modify: `src/index.css`
- Delete: `src/hooks/UsarEscalaPagina.js` (only after confirming its sole caller remains `src/App.jsx`)
- Modify: `src/components/layout/CabeceraPagina/CabeceraPagina.jsx`
- Modify: `src/components/layout/Inicio/Inicio.jsx`
- Modify: `src/components/layout/Nosotros/Nosotros.jsx`
- Test: browser viewport and computed-layout checks

**Interfaces:**
- Consumes: existing components, assets, navigation config, and Talentea color/font tokens.
- Produces: upper sections sized by content within a shared `max-w-6xl` container, with no document-wide landscape zoom.

- [x] **Step 1: Record the failing layout checks before changing styles.** At 1440×900, 768×1024, 390×844, and 320×720, capture `innerWidth`, `document.documentElement.scrollWidth`, and the bounding boxes of the header, hero, and about section. Confirm the 1440px page currently uses landscape zoom and that horizontal overflow is present or masked.
- [x] **Step 2: Remove the global landscape scaling path.** Remove the `UsarEscalaPagina` call/import from `src/App.jsx`, remove the landscape `zoom` rule and root `overflow-x: hidden` from `src/index.css`, and delete the hook only if grep confirms it has no remaining callers.
- [x] **Step 3: Align the header, hero, and about section to the shared content width.** In the named components, replace large `lg:ml-*`, `lg:mr-*`, `translate-*`, and viewport-coordinate offsets with centered max-width containers, fluid gutters, and two-column layouts that stack in DOM order on small screens.
- [x] **Step 4: Verify the upper-page layout.** Re-run the same viewport checks; expected: header, hero, and about section fit their own boxes at all four sizes and no section depends on root `zoom`. The full-document overflow check runs after Task 2, which owns the lower sections. Run `npm run lint` and `npm run build`.

### Task 2: Normalize lower sections and remove the requested content

**Files:**
- Modify: `src/App.jsx`
- Modify: `src/components/layout/Vacantes/Vacantes.jsx`
- Modify: `src/components/layout/Testimonios/Testimonios.jsx`
- Modify: `src/components/layout/MisionVision/MisionVision.jsx`
- Modify: `src/components/layout/Landing/Landing.jsx`
- Modify: `src/components/layout/PieDePagina/PieDePagina.jsx`
- Test: desktop/mobile browser snapshots and layout checks

**Interfaces:**
- Consumes: shared width and responsive layout direction from Task 1.
- Produces: aligned lower-page sections; the page no longer renders Proceso or the Valores grid, while Misión and Visión remain.

- [x] **Step 1: Capture the current lower-section behavior.** Record section widths/heights and snapshots at 1440px and 390px; identify current large transforms, fixed minimum heights, and the rendered Proceso/Valores headings.
- [x] **Step 2: Remove only the requested rendered content.** Remove the Proceso import/render from `src/App.jsx`. In `MisionVision.jsx`, remove the Valores data, import, and grid while preserving the Misión, Visión, and CTA markup.
- [x] **Step 3: Apply the shared spacing and alignment to the remaining lower sections.** Replace oversized offsets and arbitrary section gaps in Vacantes, Testimonios, Misión/Visión, Landing, and footer with centered bounded containers, content-driven heights, consistent gutters, and the selected desktop/mobile grids. Preserve existing copy, imagery, form behavior, and anchors.
- [x] **Step 4: Verify content and reflow.** At 1440px, 768px, 390px, and 320px, confirm Proceso and Valores do not appear, Misión/Visión and all intended sections remain in reading order, cards reflow without horizontal overflow, and existing links/forms are still present. Run `npm run lint` and `npm run build`.

### Task 3: Keep floating contact actions usable on mobile

**Files:**
- Modify: `src/components/layout/WidgetsFlotantes/Widgets.jsx`
- Modify: `src/index.css` (widget placement, safe-area, and scroll-padding rules)
- Modify: `src/components/layout/PieDePagina/PieDePagina.jsx` (only for reserved bottom clearance)
- Modify: `index.html` (enable safe-area insets)
- Test: browser visibility, geometry, and link checks

**Interfaces:**
- Consumes: existing WhatsApp and `tel:` links plus the current footer visibility hook.
- Produces: two clear mobile actions in a fixed bottom dock with safe-area clearance; desktop contact behavior remains compact and avoids obscuring the footer.

- [x] **Step 1: Record the current failure.** At 390×844, inspect the widget’s display and bounding boxes while the footer is visible; confirm it currently disappears. Check both existing link destinations.
- [x] **Step 2: Implement the mobile dock.** Separate mobile visibility/positioning from the desktop footer-avoidance behavior. Keep WhatsApp and call controls side by side with readable labels, touch areas of at least 44px, and left/right/bottom safe-area padding. Add `viewport-fit=cover` to the existing viewport meta tag, reserve bottom clearance so footer content does not sit underneath the dock, and set root scroll padding so focused content clears the dock.
- [x] **Step 3: Verify mobile and desktop behavior.** At 320×720 and 390×844, scroll through the page and footer; expected: both links remain visible, tap targets remain usable, footer text is not covered, and destinations are unchanged. At 1440×900, verify the existing desktop footer avoidance still works. Run `npm run lint` and `npm run build`.

### Task 4: Final responsive and visual verification

**Files:**
- Verify: all files changed in Tasks 1–3
- Test: `npm run lint`, `npm run build`, browser checks, Impeccable detector

- [x] **Step 1: Run the full browser matrix.** Use `.\node_modules\.bin\agent-browser.cmd` at 1920×1080, 1440×900, 768×1024, 390×844, 844×390, and 320×720. For each viewport, verify `document.documentElement.scrollWidth <= innerWidth`; also check section order, 2×2 metrics, vacancy-card reflow, the mobile dock, and footer clearance.
- [x] **Step 2: Review the rendered page at desktop and mobile sizes.** Correct visible spacing, wrapping, or alignment issues while preserving the approved Retícula fluida direction; verify contact-action text contrast is at least 4.5:1.
- [x] **Step 3: Run final checks.** Run `npm run lint`, `npm run build`, and `C:\Users\LEO\.claude\skills\impeccable\scripts\impeccable.cmd detect --json --changed` (pass explicit changed paths if Git cannot identify them). Resolve unexplained findings.
