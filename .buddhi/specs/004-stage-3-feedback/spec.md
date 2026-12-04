# Feature Specification: Stage 3 — Feedback & Overlays (10 Components)

**Feature Branch**: `004-stage-3-feedback`

**Created**: 2026-12-04

**Status**: Draft

**Input**: User description: "Stage 3 — Feedback & Overlays (10 Components) as specified in .buddhi/COMPONENTS.md, referring to Shadcn project at .ref/ui"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Inline Feedback & Native Modal Dialogs (Priority: P1)

Application developers can communicate status, task completion, and critical confirmations using **Alert** (`#27`), **Progress** (`#28`), **Dialog** (`#29`), and **Alert Dialog** (`#30`). `Alert` renders semantic inline callouts (`default` and `destructive` variants) with optional icon, title, and description slots. `Progress` wraps native `<progress>` with a styled track and animated indicator (`value` / `max`). `Dialog` and `Alert Dialog` wrap native `<dialog>` (`showModal()` / `close()`) in the browser top-layer with backdrop dimming, focus trapping, and `ESC` handling—where `Dialog` dismisses on backdrop click and `ESC` (with optional close button), while `Alert Dialog` (`role="alertdialog"`) prevents accidental backdrop dismissal and supports `default` / `sm` sizes and optional media slots.

**Why this priority**: Inline alerts, progress bars, and modal dialogs (standard + confirmation) are the most common feedback and overlay primitives in every application. Shipping these four components establishes the shared native `<dialog>` top-layer lifecycle, focus restoration, and `DESIGN.md` overlay token patterns used by `Sheet` and `Drawer`.

**Independent Test**: Can be fully tested in isolation by rendering `Alert`, `Progress`, `Dialog`, and `Alert Dialog` in Vitest (`ng test lk --watch=false`) and NgDoc demos, verifying variant classes, progress clamping, `showModal()`/`close()` state synchronization, backdrop click dismissal (`Dialog` yes, `Alert Dialog` no), `ESC` handling, and focus restoration to the trigger.

**Acceptance Scenarios**:

1. **Given** an `Alert` (`lk-alert`) with `variant="default"` or `variant="destructive"`, an optional icon, `AlertTitle`, and `AlertDescription`, **When** rendered, **Then** it exposes `role="alert"`, aligns icon and text columns cleanly, and applies `DESIGN.md` semantic card/destructive tokens.
2. **Given** a `Progress` (`lk-progress`) bound to `value` and `max` (default `100`), **When** `value` changes (or is `null`/`undefined` for indeterminate), **Then** the underlying `<progress>` and visual indicator bar reflect the clamped percentage (`0%`–`100%`) and `aria-valuenow`/`aria-valuemax` semantics.
3. **Given** a `Dialog` with `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter`, and `DialogClose`, **When** the user activates the trigger, **Then** the native `<dialog>` opens via `showModal()`, traps focus inside, closes on `ESC`, backdrop click, or close button, and restores focus to the trigger.
4. **Given** an `Alert Dialog` (`role="alertdialog"`) with `AlertDialogAction` and `AlertDialogCancel`, **When** the user clicks the backdrop, **Then** the dialog remains open; **When** the user activates `AlertDialogCancel` or `AlertDialogAction`, **Then** the dialog closes and emits the corresponding action/cancel event.

---

### User Story 2 - Slide-Out Panels & Gesture Drawers (Priority: P2)

Developers can present edge-anchored panels and mobile-friendly bottom/side drawers using **Sheet** (`#31`) and **Drawer** (`#32`). Both build on native `<dialog>` (`showModal()` / `close()`): `Sheet` slides in from `top`, `right`, `bottom`, or `left` with an optional close button, header, footer, title, and description; `Drawer` adds a drag handle (on bottom/top directions) and pointer/touch drag-to-dismiss gestures with threshold snapping across all four directions (`bottom` default, `top`, `left`, `right`).

**Why this priority**: Navigation drawers, filter panels, and mobile action sheets extend the native `<dialog>` foundation from P1 with directional slide transitions and pointer gesture handling without requiring third-party drawer libraries.

**Independent Test**: Can be tested independently by opening `Sheet` and `Drawer` for each direction (`top`, `right`, `bottom`, `left`), verifying slide classes/attributes, backdrop/ESC dismissal, and simulating pointer down/move/up drag gestures on `Drawer` below and above the dismiss threshold.

**Acceptance Scenarios**:

1. **Given** a `Sheet` configured with `side="right" | "left" | "top" | "bottom"`, **When** opened via `SheetTrigger` or controlled `open` `model()`, **Then** it opens in the top layer anchored to the specified viewport edge with smooth enter/exit transitions and closes via close button, backdrop click, or `ESC`.
2. **Given** a `Drawer` with `direction="bottom"` (or `top`/`left`/`right`), **When** the user drags the drawer handle/content beyond the dismiss threshold (e.g., >40% of panel size or high-velocity swipe) and releases, **Then** the drawer closes and updates its `open` `model()` to `false`; **When** released below the threshold, **Then** it snaps back to its open position.

---

### User Story 3 - Anchored Overlays & Hover Previews (Priority: P3)

Developers can attach contextual popovers, tooltips, and rich hover cards to any trigger element using **Popover** (`#33`), **Tooltip** (`#34`), and **Hover Card** (`#35`), powered by `@angular/cdk/overlay`. `Popover` opens on click/activation with `side`, `align`, and `sideOffset` positioning, collision flipping, optional anchor element, and `PopoverHeader`/`PopoverTitle`/`PopoverDescription` subcomponents. `Tooltip` displays concise `role="tooltip"` hints with an arrow on hover/focus after a configurable `delayDuration` (with `TooltipProvider` defaults). `Hover Card` displays rich preview content on hover/focus with configurable `openDelay` and `closeDelay` so users can move the pointer into the card without it closing prematurely.

**Why this priority**: Anchored overlays require viewport collision detection, dynamic flipping, and hover/focus timing coordination that native `[popover]` + CSS Anchor Positioning cannot yet guarantee across all target browsers and `jsdom` test environments.

**Independent Test**: Can be tested independently by attaching `Popover`, `Tooltip`, and `Hover Card` to buttons/links, triggering click, mouseenter/mouseleave, and focus/blur events, verifying CDK overlay attachment, `aria-describedby` / `aria-expanded` attributes, delay timers, and `ESC` / outside-click dismissal.

**Acceptance Scenarios**:

1. **Given** a `Popover` trigger and `PopoverContent` (`align`, `side`, `sideOffset`), **When** the user clicks the trigger, **Then** the CDK overlay opens anchored to the trigger (or `PopoverAnchor`), updates `aria-expanded="true"`, and closes on `ESC` or outside click while restoring focus.
2. **Given** a `Tooltip` attached to a focusable trigger inside a `TooltipProvider`, **When** the user hovers or focuses the trigger, **Then** the tooltip with arrow appears after `delayDuration`, links via `aria-describedby`, and hides immediately on `ESC` or blur/mouseleave.
3. **Given** a `Hover Card` with `openDelay` and `closeDelay`, **When** the user hovers or focuses the trigger, **Then** the preview card opens after `openDelay` and remains open while the pointer moves from the trigger into the `HoverCardContent` within `closeDelay`.

---

### User Story 4 - Toast Notification System (Priority: P4)

Developers can dispatch non-blocking, stackable notifications from anywhere in the application using **Sonner** (`#36`) (`lk-toaster` + `LkToastService`). `lk-toaster` renders notifications in the browser top-layer via `[popover="manual"]` (with `@angular/cdk/overlay` fallback when `[popover]` is unavailable) and supports `toast()`, `success()`, `info()`, `warning()`, `error()`, `loading()`, `promise()`, and `dismiss()` methods, configurable viewport `position`, `visibleToasts` stacking/expansion, auto-dismiss timers that pause on hover/focus, action/cancel buttons, and pointer swipe-to-dismiss.

**Why this priority**: Global toast notifications are a standalone service + host component that depend on `lucide-angular` icons and top-layer styling, cleanly decoupled from modal dialogs and anchored overlays.

**Independent Test**: Can be tested independently by mounting `lk-toaster`, invoking `LkToastService` methods (`success`, `error`, `loading`, `promise`, `dismiss`), advancing timers to verify auto-dismiss and hover-pause, clicking action buttons, and simulating swipe-to-dismiss.

**Acceptance Scenarios**:

1. **Given** `lk-toaster` is mounted, **When** a caller invokes `toastService.success('Saved')` or `toastService.error('Failed', { description, action })`, **Then** a toast appears with the matching `lucide-angular` status icon, title, optional description, and action button inside an accessible live region.
2. **Given** `toastService.promise(promise, { loading, success, error })`, **When** the promise is pending, **Then** a loading toast with spinner is shown; **When** it resolves or rejects, **Then** the same toast updates in place to the success or error state.
3. **Given** multiple active toasts, **When** a toast's duration elapses (while not hovered/focused) or the user swipes/clicks dismiss, **Then** the toast is removed and remaining toasts re-stack smoothly.

---

### User Story 5 - Library Exports, NgDoc Showcase & Automated Verification (Priority: P5)

Library consumers and contributors can import all 10 Stage 3 components and `LkToastService` from `lk` (`projects/lk/src/public-api.ts`), explore live interactive demos and auto-generated TypeScript API documentation in `projects/docs` (NgDoc), and verify the entire stage via `ng build lk`, `ng build docs`, and `ng test lk --watch=false`.

**Why this priority**: Public barrel exports, NgDoc documentation pages, and automated tests are required to deliver Stage 3 at the same production quality bar as Stages 1 and 2.

**Independent Test**: Can be verified by running `ng build lk`, `ng build docs`, and `ng test lk --watch=false`, confirming zero build errors and 100% passing Vitest unit tests across all 10 component suites.

**Acceptance Scenarios**:

1. **Given** the `projects/lk` library, **When** `ng build lk` and `ng test lk --watch=false` run, **Then** all 10 Stage 3 components export from `projects/lk/src/public-api.ts`, compile cleanly, and pass their unit test suites.
2. **Given** `projects/docs`, **When** `ng build docs` runs, **Then** each of the 10 Stage 3 components has an NgDoc page (`ng-doc.page.ts`, `index.md`, and live demo components) covering variants, positions/directions, and interactive states.

---

### Edge Cases

- What happens when `Dialog`, `Alert Dialog`, `Sheet`, or `Drawer` is rendered in an environment without `HTMLDialogElement.prototype.showModal` (e.g., `jsdom` or SSR)? The component must guard `showModal()`/`close()` calls with feature detection and fall back gracefully to attribute/class-based open state without throwing.
- What happens when multiple modal dialogs are nested or stacked (e.g., an `Alert Dialog` confirmation opened from inside a `Dialog` or `Sheet`)? Each `<dialog>` manages its own open state and top-layer stacking order, and pressing `ESC` closes only the topmost dismissible dialog.
- What happens when `Alert Dialog` receives an `ESC` key (`cancel` event on `<dialog>`)? By default, `Alert Dialog` prevents default `cancel` or requires explicit Cancel/Action confirmation unless configured otherwise, and never dismisses on backdrop click.
- What happens when `Progress` receives `value < 0`, `value > max`, `max <= 0`, or `null`/`undefined`? Numeric values are clamped to `[0, max]`, invalid `max` defaults safely to `100`, and `null`/`undefined` renders an indeterminate state (`aria-valuenow` omitted).
- What happens when `Drawer` drag starts inside scrollable content? Drag-to-dismiss only engages when the drag originates on the handle or when the inner scroll container is at scroll boundary (`scrollTop === 0` for bottom drawer), avoiding conflict with normal content scrolling.
- What happens when a user hovers a `Tooltip` or `Hover Card` trigger and presses `ESC`? The overlay closes immediately per WCAG 1.4.13 (Content on Hover or Focus) without requiring pointer movement.
- What happens when `LkToastService` dispatches a burst of toasts exceeding `visibleToasts`? Excess toasts queue or collapse cleanly behind the visible stack without overflowing the viewport, and `dismiss()` with no ID clears all active toasts.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: **Alert** (`#27`) MUST provide `lk-alert`, `lk-alert-title`, and `lk-alert-description` (or attribute/element selectors matching `lk` conventions) with `role="alert"` and `cva` variants (`default`, `destructive`) using `DESIGN.md` semantic tokens.
- **FR-002**: **Progress** (`#28`) MUST wrap a native `<progress>` element with `value` (`number | null | undefined`) and `max` (`number`, default `100`) signal inputs, clamped percentage indicator transform, and indeterminate state support.
- **FR-003**: **Dialog** (`#29`) MUST wrap a native `<dialog>` using `showModal()` / `close()`, supporting controlled `open` `model()`, `DialogTrigger`, `DialogContent` (`showCloseButton`), `DialogHeader`, `DialogFooter` (`showCloseButton`), `DialogTitle`, `DialogDescription`, `DialogClose`, backdrop-click dismissal, `ESC` dismissal, and focus restoration.
- **FR-004**: **Alert Dialog** (`#30`) MUST wrap a native `<dialog>` with `role="alertdialog"`, `size` (`default` | `sm`), `AlertDialogMedia`, `AlertDialogHeader`, `AlertDialogFooter`, `AlertDialogTitle`, `AlertDialogDescription`, `AlertDialogAction` (with `Button` variants), and `AlertDialogCancel`, blocking accidental backdrop-click dismissal.
- **FR-005**: **Sheet** (`#31`) MUST wrap a native `<dialog>` supporting `side` (`top` | `right` | `bottom` | `left`), `showCloseButton`, `SheetHeader`, `SheetFooter`, `SheetTitle`, `SheetDescription`, and `SheetClose`.
- **FR-006**: **Drawer** (`#32`) MUST wrap a native `<dialog>` supporting `direction` (`bottom` | `top` | `left` | `right`), drag handle visual on vertical directions, pointer/touch drag-to-dismiss with threshold snapping, and `DrawerHeader`/`DrawerFooter`/`DrawerTitle`/`DrawerDescription`/`DrawerClose`.
- **FR-007**: **Popover** (`#33`) MUST use `@angular/cdk/overlay` to render anchored floating content with `align` (`start` | `center` | `end`), `side` (`top` | `right` | `bottom` | `left`), `sideOffset`, optional `PopoverAnchor`, collision flipping, outside-click & `ESC` dismissal, and `PopoverHeader`/`PopoverTitle`/`PopoverDescription`.
- **FR-008**: **Tooltip** (`#34`) MUST use `@angular/cdk/overlay` with `TooltipProvider` (`delayDuration` configuration), `TooltipTrigger`, and `TooltipContent` (`side`, `sideOffset`, arrow indicator, `role="tooltip"`), opening on hover/focus and dismissing on blur/mouseleave/`ESC`.
- **FR-009**: **Hover Card** (`#35`) MUST use `@angular/cdk/overlay` with `openDelay` and `closeDelay` timers so pointer transition from `HoverCardTrigger` to `HoverCardContent` keeps the card open, dismissing on `ESC` or delayed leave/blur.
- **FR-010**: **Sonner (Toast)** (`#36`) MUST provide `lk-toaster` (using `[popover="manual"]` top-layer with `@angular/cdk/overlay` fallback) and injectable `LkToastService` supporting `toast()`, `success()`, `info()`, `warning()`, `error()`, `loading()`, `promise()`, and `dismiss()`, with `lucide-angular` status icons, stacking, `position` presets, `duration` auto-dismiss with hover/focus pause, action/cancel buttons, and swipe-to-dismiss.
- **FR-011**: **Styling & Angular 22 Idioms**: All components MUST be standalone + `OnPush` by default (without setting them explicitly), use Angular 22 signals (`input()`, `output()`, `model()`, `computed()`, `inject()`), use `cn()` (`clsx` + `tailwind-merge`) with `DESIGN.md` `oklch` CSS variables, and avoid `ngClass` / `ngStyle` or hardcoded colors.
- **FR-012**: **Accessibility (A11Y)**: All Stage 3 components MUST comply with **WCAG 2.2 AA / EN 301 549** per the `a11y` skill and `.agents/rules/a11y.md`, including:
  - Semantic roles and ARIA attributes (`role="alert"`, `role="dialog"`, `role="alertdialog"`, `role="tooltip"`, `aria-labelledby`, `aria-describedby`, `aria-expanded`, `aria-live="polite"` / `"assertive"` for toasts).
  - Full keyboard operability (`Tab` focus trapping inside modal dialogs/sheets/drawers, `ESC` dismissal for non-alert overlays and WCAG 1.4.13 hover/focus content, focus restoration to triggers on close).
  - Unbroken `:focus-visible` rings (`--ring`) and verified WCAG 2.2 AA contrast ratios (`4.5:1` normal text, `3:1` large text and UI components) validated via `buddhi scripts verify-a11y` and `check_contrast`.
- **FR-013**: **Exports, Docs & Tests**: All 10 components and `LkToastService` MUST be exported from `projects/lk/src/public-api.ts`, documented with live demos in `projects/docs`, and covered by Vitest unit tests in `projects/lk`.

### Key Entities

- **Dialog / Sheet / Drawer State**: Controlled/uncontrolled `open` boolean (`model<boolean>(false)`), trigger element reference for focus restoration, and direction/side configuration (`top` | `right` | `bottom` | `left`).
- **Anchored Overlay Configuration**: `side` (`top` | `right` | `bottom` | `left`), `align` (`start` | `center` | `end`), `sideOffset` (number), and timing (`delayDuration`, `openDelay`, `closeDelay`).
- **ToastItem / ToastOptions**: Unique `id`, `type` (`default` | `success` | `info` | `warning` | `error` | `loading`), `title`, optional `description`, `duration`, `dismissible`, optional `action` / `cancel` callbacks with labels, and `createdAt` timestamp.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All 10 Stage 3 components (`Alert`, `Progress`, `Dialog`, `Alert Dialog`, `Sheet`, `Drawer`, `Popover`, `Tooltip`, `Hover Card`, `Sonner`) and `LkToastService` are implemented, exported from `projects/lk/src/public-api.ts`, and compile cleanly with `ng build lk` (0 errors).
- **SC-002**: 100% of unit tests across all 10 component suites pass under `ng test lk --watch=false`, covering variants, open/close/drag/hover/toast lifecycles, and keyboard/ARIA contracts.
- **SC-003**: `ng build docs` succeeds with 0 errors and all 10 Stage 3 components have dedicated NgDoc pages with interactive demos in `projects/docs`.
- **SC-004**: Static accessibility verification (`buddhi scripts verify-a11y`) passes with 0 critical/serious violations across all Stage 3 component templates and styles.
- **SC-005**: All components adapt seamlessly to light/dark themes and `DESIGN.md` style tokens with zero hardcoded hex/RGB colors.

## Assumptions

- Existing Stage 0 utilities (`cn.ts`, `tokens.css`, `themes.ts`, `styles.ts`), Stage 1 primitives (`Button`, `Icon`), and `@angular/cdk` (`^22.3.2` already in `package.json`) are available for reuse.
- `Alert`, `Progress`, `Dialog`, `Alert Dialog`, `Sheet`, `Drawer`, `Popover`, `Tooltip`, `Hover Card`, and `Sonner` mirror the visual design and subcomponent anatomy of `.ref/ui/apps/v4/registry/new-york-v4/ui/`.
- NgDoc documentation in `projects/docs` follows the exact category and page structure established by Stages 1 and 2.
