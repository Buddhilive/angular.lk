# Implementation Plan: Stage 3 — Feedback & Overlays (10 Components)

**Branch**: `004-stage-3-feedback` | **Date**: 2026-12-04 | **Spec**: [spec.md](file:///c:/DevDojo/Buddhi/angular.lk/.buddhi/specs/004-stage-3-feedback/spec.md)

**Input**: Feature specification from `.buddhi/specs/004-stage-3-feedback/spec.md`

## Summary

Implement the 10 Stage 3 Feedback & Overlays components (`Alert`, `Progress`, `Dialog`, `Alert Dialog`, `Sheet`, `Drawer`, `Popover`, `Tooltip`, `Hover Card`, and `Sonner`) in `projects/lk` with full NgDoc documentation and interactive demos in `projects/docs` and Vitest unit tests.

Technical approach:
- **Inline Primitives (`Alert`, `Progress`)**: Pure semantic HTML (`role="alert"`, native `<progress>`) styled with `cva` + `cn()` and `DESIGN.md` `oklch` CSS tokens.
- **Native `<dialog>` Top-Layer Seam (`Dialog`, `Alert Dialog`, `Sheet`, `Drawer`)**: Shared `dialog-controller.ts` utility wrapping `HTMLDialogElement.showModal()` / `close()` with feature-detection guards for `jsdom`/SSR, `aria-labelledby` / `aria-describedby` ID coordination, focus restoration, backdrop-click handling (disabled on `Alert Dialog`), `ESC` (`cancel`) handling, and pointer/touch drag-to-dismiss on `Drawer`.
- **CDK Anchored Overlay Seam (`Popover`, `Tooltip`, `Hover Card`)**: Shared `overlay-positions.ts` helper mapping `side` (`top` | `right` | `bottom` | `left`), `align` (`start` | `center` | `end`), and `sideOffset` to `@angular/cdk/overlay` `ConnectedPosition[]` with automatic collision flipping, `ESC` / outside-click dismissal, and hover/focus delay bridges (`TooltipProvider`, `openDelay`/`closeDelay`).
- **Toast System (`Sonner`)**: Signal-backed `LkToastService` + `lk-toaster` using `[popover="manual"]` top-layer rendering (with `@angular/cdk/overlay` fallback), `lucide-angular` status icons, `promise()` lifecycle updates, stacking, hover/focus timer pause, action/cancel buttons, and pointer swipe-to-dismiss.

## Technical Context

**Language/Version**: TypeScript ~6.0.2, Angular ^22.3.0 (standalone + `OnPush` by default, signal `input()` / `output()` / `model()` / `computed()` / `inject()`)

**Primary Dependencies**: `@angular/cdk` ^22.3.2 (`OverlayModule`, `A11yModule`), `class-variance-authority` ^0.7.1, `clsx` ^2.1.1, `tailwind-merge` ^3.7.3, `lucide-angular` ^1.0.0, Tailwind CSS v4 (`@tailwindcss/postcss` ^4.3.5)

**Storage**: N/A (in-memory signal state for overlays and `LkToastService`)

**Testing**: Vitest ^5.0.0 with `jsdom` ^31.0.0 via `ng test lk --watch=false`

**Target Platform**: Modern evergreen browsers (Chrome, Firefox, Safari, Edge) + SSR-safe / `jsdom`-safe feature detection

**Project Type**: Angular 22 component library (`projects/lk`) + NgDoc documentation site (`projects/docs`)

**Performance Goals**: Zero layout-thrashing during `Drawer`/`Sonner` pointer drag (use `transform` + `requestAnimationFrame` or direct CSS custom properties); `OnPush` + fine-grained signals so unrelated subtrees do not re-render on toast or overlay state changes.

**Constraints**:
- Zero `ngClass` / `ngStyle` — use `class` / `style` bindings with `cn(...)`.
- Zero hardcoded hex/RGB colors — use `DESIGN.md` `oklch` CSS variables (`--background`, `--foreground`, `--card`, `--popover`, `--destructive`, `--border`, `--ring`).
- Feature-detect `HTMLDialogElement.prototype.showModal` and `HTMLElement.prototype.showPopover` so `jsdom` tests and SSR never throw.

**Scale/Scope**: 10 UI components + 1 injectable service (`LkToastService`) + 2 shared internal utilities (`dialog-controller.ts`, `overlay-positions.ts`) + 10 Vitest spec files + 10 NgDoc documentation pages with live demos.

## AGENTS.md & DESIGN.md Compliance Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] **Project build & test commands adhered to**: `ng build lk`, `ng build docs`, `ng test lk --watch=false`
- [x] **Architectural constraints respected**: Native HTML elements first (`<dialog>`, `<progress>`, `role="alert"`, `[popover="manual"]`), `@angular/cdk/overlay` fallback for anchored positioning (`Popover`, `Tooltip`, `Hover Card`); Angular 22 signals; zero `ngClass`/`ngStyle`.
- [x] **No unapproved external dependencies introduced**: Uses only dependencies already declared in `package.json` (`@angular/cdk`, `lucide-angular`, `cva`, `clsx`, `tailwind-merge`).
- [x] **DESIGN.md compliance**: All components consume `projects/lk/src/styles/tokens.css` semantic tokens (`bg-card`, `bg-popover`, `bg-background`, `text-foreground`, `text-muted-foreground`, `text-destructive`, `border-border`, `ring-ring`) with hairline borders, `--radius` scale, and unbroken `:focus-visible` outlines.

## Accessibility Strategy (WCAG 2.2 AA / EN 301 549)

Per `.agents/rules/a11y.md` and `.agents/skills/a11y/SKILL.md` (**Standard AA** profile):

1. **Modals (`Dialog`, `Alert Dialog`, `Sheet`, `Drawer`)** (`guide-modals.md`):
   - Native `<dialog>` opened via `showModal()` provides top-layer isolation, `Tab`/`Shift+Tab` focus containment, and automatic focus return to the invoking trigger on `close()`.
   - Wire `aria-labelledby` to the title element ID and `aria-describedby` to the description element ID via context signals.
   - Provide an accessible close `<button>` (`aria-label="Close"` or `<span class="sr-only">Close</span>`) whenever `showCloseButton` is enabled.
   - `Alert Dialog` uses `role="alertdialog"` and blocks accidental backdrop-click dismissal.
2. **Anchored Overlays (`Popover`, `Tooltip`, `Hover Card`)** (`guide-tooltips-popovers.md`, WCAG 1.4.13):
   - Triggers must be focusable (`<button>`, `<a>`, or `tabindex="0"`).
   - **Dismissible**: Pressing `Escape` closes the overlay without moving focus away from the trigger.
   - **Hoverable**: `Tooltip` and `Hover Card` keep the overlay open when the pointer moves from the trigger onto the floating content (`closeDelay` / hover bridge).
   - **Persistent**: `Tooltip` and `Hover Card` do not auto-timeout while hovered or focused.
   - `Tooltip` sets `role="tooltip"` and links the trigger via `aria-describedby`. `Popover` sets `aria-expanded` and `aria-controls` on the trigger.
3. **Alerts & Toasts (`Alert`, `Sonner`)** (`guide-toasts-notifications.md`, WCAG 4.1.3 & 2.2.1):
   - `Alert` uses `role="alert"` for immediate inline status/error callouts.
   - `lk-toaster` maintains a standing live-region container in the DOM before toasts arrive; individual toasts use `role="status"` (default/success/info/loading) or `role="alert"` (error/warning) without stacking redundant `aria-live` attributes.
   - Never steal focus when a toast appears.
   - Toasts with `action` or `cancel` buttons default to `duration: Infinity` (persistent until dismissed) so keyboard/screen-reader users can reach them (SC 2.2.1).
   - Every dismissible toast includes a keyboard-reachable `<button>` with `aria-label="Close toast"` and `Escape` dismissal when focused.
4. **Verification Gate**:
   - Run `buddhi scripts verify-a11y` via `terminal-runner` and `check_contrast` on any new token/variant pairs before sign-off.
   - Dispatch an unprimed subagent for `fresh-context` Section 7 verification where applicable.

## Architectural Trade-offs (3 Lenses)

- **Fewest-slices**: Implementing shared `dialog-controller.ts` and `overlay-positions.ts` helpers once prevents duplicating `showModal()`/`jsdom` guards across 4 modal components and `ConnectedPosition[]` math across 3 overlay components.
- **Risk-first**:
  1. *`jsdom` / SSR API gaps*: Guard `dialog.showModal?.()`, `dialog.close?.()`, and `el.showPopover?.()` with `typeof ... === 'function'` checks plus `data-state="open" | "closed"` attributes.
  2. *`Drawer` scroll vs drag conflict*: Only initiate pointer drag-to-dismiss when dragging the drawer handle or when the scrollable content is at its scroll boundary (`scrollTop === 0`).
  3. *`Tooltip` / `Hover Card` hover-bridge flicker*: Cancel pending close timers on `mouseenter` of the floating overlay pane and re-arm on `mouseleave`.
- **Seam-quality**: Each component exposes clean Angular signals (`input()`, `model()`, `output()`) and typed `InjectionToken` contexts (`LK_*_CONTEXT`), keeping CDK `OverlayRef` and native `HTMLDialogElement` details encapsulated.

## Project Structure

### Documentation (this feature)

```text
.buddhi/specs/004-stage-3-feedback/
├── spec.md              # Feature specification (/specify output)
├── plan.md              # This file (/spec-plan output)
└── tasks.md             # Phase 2 output (/spec-tasks command)
```

### Source Code (repository root)

```text
projects/lk/src/
├── public-api.ts                                    # Export all 10 Stage 3 components + LkToastService
└── lib/
    ├── utils/
    │   ├── dialog-controller.ts                     # Shared native <dialog> lifecycle, focus restore & jsdom/SSR guard
    │   ├── dialog-controller.spec.ts
    │   ├── overlay-positions.ts                     # Shared CDK ConnectedPosition[] builder (side/align/sideOffset)
    │   └── overlay-positions.spec.ts
    ├── services/
    │   ├── toast.service.ts                         # Signal-backed LkToastService (toast, success, info, warning, error, loading, promise, dismiss)
    │   └── toast.service.spec.ts
    └── components/
        ├── alert/                                   # #27 Alert (lk-alert, lk-alert-title, lk-alert-description)
        │   ├── alert.ts
        │   ├── alert.spec.ts
        │   └── index.ts
        ├── progress/                                # #28 Progress (lk-progress)
        │   ├── progress.ts
        │   ├── progress.spec.ts
        │   └── index.ts
        ├── dialog/                                  # #29 Dialog (lk-dialog, lkDialogTrigger, lk-dialog-content, header/footer/title/description/close)
        │   ├── dialog.ts
        │   ├── dialog.spec.ts
        │   └── index.ts
        ├── alert-dialog/                            # #30 Alert Dialog (lk-alert-dialog, trigger, content, media, header, footer, title, description, action, cancel)
        │   ├── alert-dialog.ts
        │   ├── alert-dialog.spec.ts
        │   └── index.ts
        ├── sheet/                                   # #31 Sheet (lk-sheet, trigger, content [side], header, footer, title, description, close)
        │   ├── sheet.ts
        │   ├── sheet.spec.ts
        │   └── index.ts
        ├── drawer/                                  # #32 Drawer (lk-drawer, trigger, content [direction], header, footer, title, description, close)
        │   ├── drawer.ts
        │   ├── drawer.spec.ts
        │   └── index.ts
        ├── popover/                                 # #33 Popover (lk-popover, trigger, anchor, content, header, title, description)
        │   ├── popover.ts
        │   ├── popover.spec.ts
        │   └── index.ts
        ├── tooltip/                                 # #34 Tooltip (lk-tooltip-provider, lk-tooltip, trigger, content)
        │   ├── tooltip.ts
        │   ├── tooltip.spec.ts
        │   └── index.ts
        ├── hover-card/                              # #35 Hover Card (lk-hover-card, trigger, content)
        │   ├── hover-card.ts
        │   ├── hover-card.spec.ts
        │   └── index.ts
        └── sonner/                                  # #36 Sonner (lk-toaster + toast item rendering)
            ├── sonner.ts
            ├── sonner.spec.ts
            └── index.ts

projects/docs/src/app/docs/components/
├── alert/                                           # NgDoc page + index.md + live demos
├── progress/
├── dialog/
├── alert-dialog/
├── sheet/
├── drawer/
├── popover/
├── tooltip/
├── hover-card/
└── sonner/
```

**Structure Decision**: Matches the exact Stage 1 and Stage 2 layout in `projects/lk/src/lib/components/<name>/` (`<name>.ts`, `<name>.spec.ts`, `index.ts`), `projects/lk/src/lib/services/`, `projects/lk/src/lib/utils/`, and `projects/docs/src/app/docs/components/<name>/`.

## Testing Strategy

1. **Native `<dialog>` Suites (`Dialog`, `Alert Dialog`, `Sheet`, `Drawer`)**:
   - Test both with `HTMLDialogElement.prototype.showModal`/`close` polyfilled/spied in `jsdom` and with missing `showModal` to verify fallback safety.
   - Verify `open` `model()` two-way binding, `aria-labelledby`/`aria-describedby`, backdrop-click dismissal (`Dialog`/`Sheet`/`Drawer` close; `Alert Dialog` stays open), `cancel` (`ESC`) behavior, and focus restoration.
   - For `Drawer`, simulate `PointerEvent` (`pointerdown`, `pointermove`, `pointerup`) below and above the dismiss threshold across directions (`bottom`, `top`, `left`, `right`).
2. **CDK Overlay Suites (`Popover`, `Tooltip`, `Hover Card`)**:
   - Query `document.querySelector(...)` for portal-rendered overlay content (matching `select.spec.ts`), and ensure `OverlayContainer` cleans up on destroy.
   - Use `vi.useFakeTimers()` + `vi.advanceTimersByTime()` for `Tooltip` `delayDuration` and `Hover Card` `openDelay`/`closeDelay` (including pointer transition from trigger to content).
   - Verify `Escape` dismissal without moving focus and `aria-describedby` / `aria-expanded` attributes.
3. **Sonner & `LkToastService` Suite**:
   - Test `toast()`, `success()`, `info()`, `warning()`, `error()`, `loading()`, `promise()` (both resolve and reject), and `dismiss(id?)`.
   - Verify auto-dismiss timers, hover/focus pause, persistent duration when `action`/`cancel` buttons are present, and pointer swipe-to-dismiss.
4. **Full Verification Gate**:
   - `ng test lk --watch=false`
   - `ng build lk`
   - `ng build docs`
   - `buddhi scripts verify-a11y`

## Complexity Tracking

> No `AGENTS.md` or `DESIGN.md` violations. All 10 components adhere to native-first primitives with `@angular/cdk/overlay` fallback only for anchored positioning (`Popover`, `Tooltip`, `Hover Card`) and `[popover="manual"]` fallback in `Sonner`.
