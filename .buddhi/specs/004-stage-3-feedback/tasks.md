---
description: "Task list for Stage 3 — Feedback & Overlays (10 Components)"
---

# Tasks: Stage 3 — Feedback & Overlays (10 Components)

**Input**: Design documents from `.buddhi/specs/004-stage-3-feedback/`
**Prerequisites**: `plan.md`, `spec.md`

**Format**: `[ID] [P?] [Story] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: User story identifier (`US1`..`US5`)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Confirm baseline library build and test suite are green before Stage 3 work begins.

- [x] T001 Verify `ng build lk` and `ng test lk --watch=false` baseline pass before Stage 3 edits

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared native `<dialog>` lifecycle controller and `@angular/cdk/overlay` positioning helper required across Stage 3 overlays.

**⚠️ CRITICAL**: Complete before starting User Story 1–3 overlay implementations.

- [x] T002 Create shared native `<dialog>` controller (`showModal()`/`close()` feature-detection for `jsdom`/SSR, `cancel` event, backdrop click, focus restoration, `aria-labelledby`/`aria-describedby` ID helpers) in `projects/lk/src/lib/utils/dialog-controller.ts`
- [x] T003 [P] Create shared `@angular/cdk/overlay` `ConnectedPosition[]` builder (`side`, `align`, `sideOffset`, collision flipping) in `projects/lk/src/lib/utils/overlay-positions.ts`
- [x] T004 [P] Write Vitest unit tests for `dialog-controller.ts` in `projects/lk/src/lib/utils/dialog-controller.spec.ts`
- [x] T005 [P] Write Vitest unit tests for `overlay-positions.ts` in `projects/lk/src/lib/utils/overlay-positions.spec.ts`

**Checkpoint**: Foundation ready — user story slices can proceed.

---

## Phase 3: User Story 1 — Inline Feedback & Native Modal Dialogs (Priority: P1) 🎯 MVP

**Goal**: Deliver `Alert` (`#27`), `Progress` (`#28`), `Dialog` (`#29`), and `Alert Dialog` (`#30`) with WCAG 2.2 AA semantics and `DESIGN.md` tokens.

**Independent Test**: Run `ng test lk --watch=false` for `alert`, `progress`, `dialog`, and `alert-dialog` specs verifying variants, progress clamping, `showModal()`/`close()` sync, backdrop-click rules, `ESC` dismissal, and focus restoration.

### Tests for User Story 1

- [x] T006 [P] [US1] Write Vitest unit tests for `LkAlert`, `LkAlertTitle`, `LkAlertDescription` (`role="alert"`, `default`/`destructive` variants, icon grid slot) in `projects/lk/src/lib/components/alert/alert.spec.ts`
- [x] T007 [P] [US1] Write Vitest unit tests for `LkProgress` (native `<progress>`, `[0, max]` clamping, indeterminate `null`/`undefined`, `aria-valuenow`/`aria-valuemax`) in `projects/lk/src/lib/components/progress/progress.spec.ts`
- [x] T008 [P] [US1] Write Vitest unit tests for `LkDialog` & subcomponents (`showModal()`, `open` `model()`, backdrop click, `ESC`, close button, focus restore, `aria-labelledby`/`aria-describedby`) in `projects/lk/src/lib/components/dialog/dialog.spec.ts`
- [x] T009 [P] [US1] Write Vitest unit tests for `LkAlertDialog` & subcomponents (`role="alertdialog"`, `size="default" | "sm"`, backdrop-click blocked, `AlertDialogAction`/`AlertDialogCancel`, `AlertDialogMedia`) in `projects/lk/src/lib/components/alert-dialog/alert-dialog.spec.ts`

### Implementation for User Story 1

- [x] T010 [P] [US1] Implement `LkAlert`, `LkAlertTitle`, `LkAlertDescription` in `projects/lk/src/lib/components/alert/alert.ts` and `index.ts` (ref `.ref/ui/apps/v4/registry/new-york-v4/ui/alert.tsx`)
- [x] T011 [P] [US1] Implement `LkProgress` in `projects/lk/src/lib/components/progress/progress.ts` and `index.ts` (ref `.ref/ui/apps/v4/registry/new-york-v4/ui/progress.tsx`)
- [x] T012 [P] [US1] Implement `LkDialog`, `LkDialogTrigger`, `LkDialogContent`, `LkDialogHeader`, `LkDialogFooter`, `LkDialogTitle`, `LkDialogDescription`, `LkDialogClose` in `projects/lk/src/lib/components/dialog/dialog.ts` and `index.ts` (ref `.ref/ui/apps/v4/registry/new-york-v4/ui/dialog.tsx`)
- [x] T013 [P] [US1] Implement `LkAlertDialog`, `LkAlertDialogTrigger`, `LkAlertDialogContent`, `LkAlertDialogMedia`, `LkAlertDialogHeader`, `LkAlertDialogFooter`, `LkAlertDialogTitle`, `LkAlertDialogDescription`, `LkAlertDialogAction`, `LkAlertDialogCancel` in `projects/lk/src/lib/components/alert-dialog/alert-dialog.ts` and `index.ts` (ref `.ref/ui/apps/v4/registry/new-york-v4/ui/alert-dialog.tsx`)
- [x] T014 [US1] Verify US1 unit tests pass via `ng test lk --watch=false` and run `buddhi scripts verify-a11y` on US1 components

**Checkpoint**: User Story 1 (MVP) is complete and independently verified.

---

## Phase 4: User Story 2 — Slide-Out Panels & Gesture Drawers (Priority: P2)

**Goal**: Deliver `Sheet` (`#31`) and `Drawer` (`#32`) built on native `<dialog>` across all 4 directions (`top`, `right`, `bottom`, `left`) with pointer/touch drag-to-dismiss on `Drawer`.

**Independent Test**: Run `ng test lk --watch=false` for `sheet` and `drawer` specs verifying all 4 side/direction variants, close triggers, and `Drawer` pointer drag below/above threshold.

### Tests for User Story 2

- [x] T015 [P] [US2] Write Vitest unit tests for `LkSheet` (`side="right" | "left" | "top" | "bottom"`, `showCloseButton`, backdrop/`ESC` close) in `projects/lk/src/lib/components/sheet/sheet.spec.ts`
- [x] T016 [P] [US2] Write Vitest unit tests for `LkDrawer` (`direction="bottom" | "top" | "left" | "right"`, drag handle, pointer drag snap-back vs dismiss threshold) in `projects/lk/src/lib/components/drawer/drawer.spec.ts`

### Implementation for User Story 2

- [x] T017 [P] [US2] Implement `LkSheet`, `LkSheetTrigger`, `LkSheetContent`, `LkSheetHeader`, `LkSheetFooter`, `LkSheetTitle`, `LkSheetDescription`, `LkSheetClose` in `projects/lk/src/lib/components/sheet/sheet.ts` and `index.ts` (ref `.ref/ui/apps/v4/registry/new-york-v4/ui/sheet.tsx`)
- [x] T018 [P] [US2] Implement `LkDrawer`, `LkDrawerTrigger`, `LkDrawerContent`, `LkDrawerHeader`, `LkDrawerFooter`, `LkDrawerTitle`, `LkDrawerDescription`, `LkDrawerClose` with pointer/touch drag-to-dismiss in `projects/lk/src/lib/components/drawer/drawer.ts` and `index.ts` (ref `.ref/ui/apps/v4/registry/new-york-v4/ui/drawer.tsx`)
- [x] T019 [US2] Verify US2 unit tests pass via `ng test lk --watch=false` and run `buddhi scripts verify-a11y` on US2 components

**Checkpoint**: User Stories 1 and 2 work independently.

---

## Phase 5: User Story 3 — Anchored Overlays & Hover Previews (Priority: P3)

**Goal**: Deliver `Popover` (`#33`), `Tooltip` (`#34`), and `Hover Card` (`#35`) backed by `@angular/cdk/overlay` with WCAG 1.4.13 compliance (hoverable, dismissible via `ESC`, persistent while hovered/focused).

**Independent Test**: Run `ng test lk --watch=false` for `popover`, `tooltip`, and `hover-card` specs using `vi.useFakeTimers()`, verifying CDK overlay attachment, `aria-describedby`/`aria-expanded`, hover-bridge continuity, and `ESC`/outside-click dismissal.

### Tests for User Story 3

- [x] T020 [P] [US3] Write Vitest unit tests for `LkPopover` (`side`, `align`, `sideOffset`, `PopoverAnchor`, `aria-expanded`, outside click, `ESC` focus restore) in `projects/lk/src/lib/components/popover/popover.spec.ts`
- [x] T021 [P] [US3] Write Vitest unit tests for `LkTooltip` & `LkTooltipProvider` (`delayDuration`, hover/focus open, `role="tooltip"`, `aria-describedby`, `ESC` dismiss without moving focus) in `projects/lk/src/lib/components/tooltip/tooltip.spec.ts`
- [x] T022 [P] [US3] Write Vitest unit tests for `LkHoverCard` (`openDelay`, `closeDelay`, pointer move from trigger to content keeps card open, `ESC` dismiss) in `projects/lk/src/lib/components/hover-card/hover-card.spec.ts`

### Implementation for User Story 3

- [x] T023 [P] [US3] Implement `LkPopover`, `LkPopoverTrigger`, `LkPopoverAnchor`, `LkPopoverContent`, `LkPopoverHeader`, `LkPopoverTitle`, `LkPopoverDescription` in `projects/lk/src/lib/components/popover/popover.ts` and `index.ts` (ref `.ref/ui/apps/v4/registry/new-york-v4/ui/popover.tsx`)
- [x] T024 [P] [US3] Implement `LkTooltipProvider`, `LkTooltip`, `LkTooltipTrigger`, `LkTooltipContent` in `projects/lk/src/lib/components/tooltip/tooltip.ts` and `index.ts` (ref `.ref/ui/apps/v4/registry/new-york-v4/ui/tooltip.tsx`)
- [x] T025 [P] [US3] Implement `LkHoverCard`, `LkHoverCardTrigger`, `LkHoverCardContent` in `projects/lk/src/lib/components/hover-card/hover-card.ts` and `index.ts` (ref `.ref/ui/apps/v4/registry/new-york-v4/ui/hover-card.tsx`)
- [x] T026 [US3] Verify US3 unit tests pass via `ng test lk --watch=false` and run `buddhi scripts verify-a11y` on US3 components

**Checkpoint**: User Stories 1, 2, and 3 work independently.

---

## Phase 6: User Story 4 — Toast Notification System (Priority: P4)

**Goal**: Deliver `LkToastService` and `LkToaster` (`Sonner` `#36`) using `[popover="manual"]` (with `@angular/cdk/overlay` fallback), `lucide-angular` icons, `promise()` updates, stacking, hover-pause, action/cancel buttons, and swipe-to-dismiss.

**Independent Test**: Run `ng test lk --watch=false` for `toast.service.spec.ts` and `sonner.spec.ts` verifying all toast variants, `promise()` resolve/reject transitions, timer auto-dismiss + hover-pause, persistent action toasts, and swipe-to-dismiss.

### Tests for User Story 4

- [x] T027 [P] [US4] Write Vitest unit tests for `LkToastService` (`toast`, `success`, `info`, `warning`, `error`, `loading`, `promise`, `dismiss`, stacking) in `projects/lk/src/lib/services/toast.service.spec.ts`
- [x] T028 [P] [US4] Write Vitest unit tests for `LkToaster` (`[popover="manual"]` / fallback, live region roles, auto-dismiss + hover pause, action/cancel persistence, close button & `ESC`, swipe-to-dismiss) in `projects/lk/src/lib/components/sonner/sonner.spec.ts`

### Implementation for User Story 4

- [x] T029 [US4] Implement signal-backed `LkToastService` in `projects/lk/src/lib/services/toast.service.ts`
- [x] T030 [US4] Implement `LkToaster` (`lk-toaster`) in `projects/lk/src/lib/components/sonner/sonner.ts` and `index.ts` (depends on T029; ref `.ref/ui/apps/v4/registry/new-york-v4/ui/sonner.tsx`)
- [x] T031 [US4] Verify US4 unit tests pass via `ng test lk --watch=false` and run `buddhi scripts verify-a11y` on US4 components

**Checkpoint**: All 10 Stage 3 components and `LkToastService` are implemented and unit-tested.

---

## Phase 7: User Story 5 — Library Exports, NgDoc Showcase & Verification (Priority: P5)

**Goal**: Export all Stage 3 symbols from `lk`, document all 10 components in `projects/docs` with live interactive demos, and pass full library + docs builds.

**Independent Test**: Run `ng build lk`, `ng build docs`, and `ng test lk --watch=false` with 0 errors.

- [x] T032 [US5] Export all 10 Stage 3 components, `LkToastService`, and shared types from `projects/lk/src/public-api.ts`
- [x] T033 [P] [US5] Create NgDoc page & live demos for `Alert` in `projects/docs/src/app/docs/components/alert/`
- [x] T034 [P] [US5] Create NgDoc page & live demos for `Progress` in `projects/docs/src/app/docs/components/progress/`
- [x] T035 [P] [US5] Create NgDoc page & live demos for `Dialog` in `projects/docs/src/app/docs/components/dialog/`
- [x] T036 [P] [US5] Create NgDoc page & live demos for `Alert Dialog` in `projects/docs/src/app/docs/components/alert-dialog/`
- [x] T037 [P] [US5] Create NgDoc page & live demos for `Sheet` in `projects/docs/src/app/docs/components/sheet/`
- [x] T038 [P] [US5] Create NgDoc page & live demos for `Drawer` in `projects/docs/src/app/docs/components/drawer/`
- [x] T039 [P] [US5] Create NgDoc page & live demos for `Popover` in `projects/docs/src/app/docs/components/popover/`
- [x] T040 [P] [US5] Create NgDoc page & live demos for `Tooltip` in `projects/docs/src/app/docs/components/tooltip/`
- [x] T041 [P] [US5] Create NgDoc page & live demos for `Hover Card` in `projects/docs/src/app/docs/components/hover-card/`
- [x] T042 [P] [US5] Create NgDoc page & live demos for `Sonner` in `projects/docs/src/app/docs/components/sonner/`
- [x] T043 [US5] Run full verification: `ng build lk`, `ng build docs`, and `ng test lk --watch=false`

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Final accessibility gate, contrast verification, and Stage 3 roadmap completion.

- [x] T044 Run `buddhi scripts verify-a11y` and `check_contrast` across all Stage 3 components and resolve any findings
- [x] T045 Dispatch unprimed subagent for `fresh-context` A11Y verification per `.agents/rules/a11y.md`
- [x] T046 Mark Stage 3 components complete in `.buddhi/COMPONENTS.md` (if tracked) and run `buddhi generate`

---

## Dependencies & Execution Order

- **Phase 1 (Setup)** → **Phase 2 (Foundational)** → **Phases 3–6 (US1–US4)** can execute sequentially by priority (`P1` → `P2` → `P3` → `P4`) or in parallel after Phase 2.
- **Phase 7 (US5)** depends on Phases 3–6 for `public-api.ts` exports and NgDoc live demos (individual NgDoc pages `T033`–`T042` can run in parallel once `T032` is complete).
- **Phase 8 (Polish)** depends on Phase 7 completion.
