# A11y Verification Report — Stage 1 Foundations & Primitives

> **Compliance Profile:** Standard (WCAG 2.2 AA / EN 301 549)

---

## 📌 Validation Context
- **Feature/Epic:** Stage 1 — Foundations & Primitives (12 Components: `Button`, `Button Group`, `Badge`, `Label`, `Separator`, `Skeleton`, `Spinner`, `Kbd`, `Aspect Ratio`, `Direction`, `Empty`, `Item`)
- **Test Date:** 12/04/2026
- **Covers interface as of:** Branch `002-stage-1-foundations-primitives`
- **Standard version:** 2.5.0
- **Compliance Status:** ⚠️ CONDITIONAL (Headless automated & static checks passed; manual browser + screen reader verification pending)
- **Verification Independence:** fresh-context — unprimed `research` subagent audited `projects/lk/src/lib/components/` and `projects/docs/src/app/docs/components/` independently
- **Static gate (`verify-a11y`):** PASS (re-verified after `outline-none` -> `outline-2 outline-transparent` fix) — *run on: 2026-12-04*

## 1. Technical Verification (Automated & Semantics)
- [ ] **Axe-Core / Lighthouse:** Not verified — headless CLI environment without live browser runtime; requires running `ng serve docs` and auditing in browser.
- [x] **HTML Semantics:** Native `<button>`, `<a>`, `<label>`, `<kbd>`, `dir` attribute, `role="group"` (`LkButtonGroup`), `role="list"` (`LkItemGroup`), `role="status"` (`LkSpinner`), and `role="none"` / `role="separator"` (`LkSeparator`) verified across all 12 primitives and 31 passing unit tests (`ng test lk --watch=false`).
- [x] **Heading Hierarchy (H1-H6):** NgDoc component pages use sequential `H1` (page title) -> `H2` (`Live Demo`), with no skipped heading levels.

## 2. Tab Order and Focus Management
- [x] **Focus Indicator:** Interactive primitives (`LkButton`, `LkBadge`, `LkItem`, and `LabelDemoComponent` input) use `outline-2 outline-transparent` + `focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50` (survives `forced-colors` mode).
- [ ] **Logical Navigation:** Not verified in live browser — requires manual `Tab` / `Shift+Tab` keyboard walkthrough across `ng serve docs`.
- [x] **Captured Focus (Modals/Overlays):** N/A — Stage 1 contains zero modal or overlay primitives.

## 3. Behavior and Task Return
- [ ] **Screen Reader Test:** Not verified — headless environment without NVDA/JAWS/VoiceOver.
  - Pair(s) used: Pending manual QA (recommended: NVDA + Firefox, VoiceOver + Safari)
  - Who ran it and when: Pending
  - Scenarios run: `guide-buttons.md` (`Button`, `ButtonGroup`, `Badge`), `guide-forms.md` (`Label`), `guide-loading-skeleton.md` (`Skeleton`, `Spinner`), `guide-toasts-notifications.md` (`Spinner` `role="status"`), `guide-framework-mapping.md` (Angular `[attr.*]` bindings)
- [ ] **Voice Control:** Not verified via speech tool; code-read confirms visible text labels match accessible names (icon-only demo buttons include explicit `aria-label`).
- [x] **Interactive states inventoried:**
  - `LkButton`: default, hover, focus-visible, disabled (`<button disabled>` and `<a aria-disabled="true" tabindex="-1">` with capture-phase click prevention), `aria-invalid` — verified via unit tests & code-read.
  - `LkSeparator`: `decorative=true` (`role="none"`) vs `decorative=false` (`role="separator"` + `aria-orientation`) — verified via unit tests.
  - `LkDirection`: `ltr` / `rtl` nested override isolation — verified via unit tests.
- [x] **Status Change (`aria-live`):** `LkSpinner` exposes `role="status"` with configurable `ariaLabel` (default `"Loading"`); `LkSkeleton` is marked `aria-hidden="true"`.
- [x] **Form Filling:** `LkLabel` preserves native `<label for="...">` association (`label-demo.component.ts` pairs `<label lkLabel for="demo-email">` with `<input id="demo-email">`).

## 4. Visual Perception and Comprehension
- [x] **Text & UI Contrast:** Measured via MCP `check_contrast` (`profile: standard`) against `DESIGN.md` tokens:

  | Pair | Foreground | Background | Ratio | Floor | Result |
  | :--- | :--- | :--- | ---: | ---: | :--- |
  | Body text (`foreground` on `background`) | `#0a0a0a` | `#ffffff` | 19.80:1 | 4.5:1 | ✅ PASS |
  | Primary button (`primary-foreground` on `primary`) | `#fafafa` | `#171717` | 17.18:1 | 4.5:1 | ✅ PASS |
  | Destructive button (`destructive-foreground` on `destructive`) | `#fafafa` | `#e7000b` | 4.57:1 | 4.5:1 | ✅ PASS |
  | Muted text on muted surface (`muted-foreground` on `muted`) | `#737373` | `#f5f5f5` | 4.35:1 | 4.5:1 | ⚠️ FAIL (avoid small `text-muted-foreground` on solid `bg-muted`; use on `bg-background` / `bg-card` or `bg-muted/50`) |

- [ ] **Redundancy / Scale / Zoom:** Not verified in live browser — requires 200% zoom and 320px reflow check in `ng serve docs`.

## 5. Time-Based Media and Motion
- [x] **Reduced Motion:** `LkSkeleton` (`motion-safe:animate-pulse`) and `LkSpinner` (`motion-safe:animate-spin`) gate animations behind `prefers-reduced-motion: no-preference`. No video/audio media in Stage 1.

## 6. Cognitive Load and Flow
- N/A — Stage 1 primitives are stateless/single-control building blocks with no multi-step flows or timing limits.

---

## 📝 Assessment Notes or Known Blockers
- **Note 1:** `muted-foreground` (`#737373`) on solid `muted` (`#f5f5f5`) measures `4.35:1` (below `4.5:1` for normal text). `EmptyMedia` (`variant="icon"`) uses `bg-muted text-foreground` (`#0a0a0a`, high contrast), and `ItemDescription`/`EmptyDescription` render on `bg-background`/`bg-card` (`#ffffff`, `4.74:1` PASS).
- **Note 2:** Live browser Axe-Core, 200% zoom/reflow, keyboard walkthrough, and screen reader testing remain open for manual QA when serving `ng serve docs`.
