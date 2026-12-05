# Tasks: Stage 1 — Foundations & Primitives (12 Components)

**Input**: Design documents from `.buddhi/specs/002-stage-1-foundations-primitives/`
**Prerequisites**: [plan.md](./plan.md) (required), [spec.md](./spec.md) (required for user stories)

**Format**: `[ID] [P?] [Story] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: User story this task belongs to (`US1`, `US2`, `US3`, `US4`)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Verify baseline workspace build/test health and prepare NgDoc `Components` category.

- [x] T001 Verify baseline workspace health by running `ng build lk` and `ng test lk --watch=false` via `terminal-runner`
- [x] T002 [P] Create NgDoc `Components` category (`title: 'Components'`, no stage numbers) in `projects/docs/src/app/docs/components/ng-doc.category.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared `Separator` primitive used by both `ButtonGroupSeparator` (US1) and `ItemSeparator` (US3), plus contrast token verification.

**⚠️ CRITICAL**: Complete before US1 `ButtonGroupSeparator` and US3 `ItemSeparator`.

- [x] T003 [P] [US2] Implement `LkSeparator` (`lk-separator`, `orientation`, `decorative`, `role="none"` vs `role="separator"` + `aria-orientation`) in `projects/lk/src/lib/components/separator/separator.ts` and `projects/lk/src/lib/components/separator/index.ts`
- [x] T004 [P] [US2] Write unit tests for `LkSeparator` (decorative vs semantic roles, horizontal/vertical orientation, `cn()` overrides) in `projects/lk/src/lib/components/separator/separator.spec.ts`
- [x] T005 [P] Verify Stage 0/1 semantic token contrast pairs (`primary`, `secondary`, `destructive`, `muted`, `accent`, `border`) via `buddhi scripts contrast` / MCP `check_contrast`

**Checkpoint**: `LkSeparator` passes unit tests and token contrast pairs are verified.

---

## Phase 3: User Story 1 — Core Interactive & Form Primitives (`Button`, `Button Group`, `Badge`, `Label`) (Priority: P1) 🎯 MVP

**Goal**: Deliver native-first `Button`, `Button Group`, `Badge`, and `Label` primitives with full Shadcn v4 `cva` variant/size parity and WCAG 2.2 AA keyboard/focus behavior.

**Independent Test**: Run `ng test lk --watch=false` for `button`, `button-group`, `badge`, and `label` specs; verify `data-slot`, `cva` classes, `cn()` overrides, disabled `a[lkButton]` handling, and `role="group"`.

### Tests for User Story 1

- [x] T006 [P] [US1] Write unit tests for `LkButton` (all 6 variants, 8 sizes, `data-slot`/`data-variant`/`data-size`, `cn()` override, `a[lkButton]` `aria-disabled` & click prevention) in `projects/lk/src/lib/components/button/button.spec.ts`
- [x] T007 [P] [US1] Write unit tests for `LkButtonGroup`, `LkButtonGroupText`, `LkButtonGroupSeparator` (`role="group"`, `horizontal`/`vertical` `data-orientation`, nested group spacing) in `projects/lk/src/lib/components/button-group/button-group.spec.ts`
- [x] T008 [P] [US1] Write unit tests for `LkBadge` (all 6 variants, `data-slot="badge"`, anchor hover classes, `cn()` override) in `projects/lk/src/lib/components/badge/badge.spec.ts`
- [x] T009 [P] [US1] Write unit tests for `LkLabel` (`data-slot="label"`, `for` attribute association, `select-none`, disabled styles) in `projects/lk/src/lib/components/label/label.spec.ts`

### Implementation for User Story 1

- [x] T010 [P] [US1] Implement `LkButton` (`button[lkButton], a[lkButton]`) and `buttonVariants` in `projects/lk/src/lib/components/button/button.ts` and `projects/lk/src/lib/components/button/index.ts`
- [x] T011 [P] [US1] Implement `LkBadge` (`lk-badge, [lkBadge]`) and `badgeVariants` in `projects/lk/src/lib/components/badge/badge.ts` and `projects/lk/src/lib/components/badge/index.ts`
- [x] T012 [P] [US1] Implement `LkLabel` (`label[lkLabel]`) in `projects/lk/src/lib/components/label/label.ts` and `projects/lk/src/lib/components/label/index.ts`
- [x] T013 [US1] Implement `LkButtonGroup`, `LkButtonGroupText`, `LkButtonGroupSeparator`, and `buttonGroupVariants` (reusing `LkSeparator`) in `projects/lk/src/lib/components/button-group/button-group.ts` and `projects/lk/src/lib/components/button-group/index.ts`
- [x] T014 [US1] Export `button`, `button-group`, `badge`, `label`, and `separator` barrels from `projects/lk/src/public-api.ts`
- [x] T015 [US1] Run `ng test lk --watch=false` and `ng build lk` to verify US1 MVP slice independently

**Checkpoint**: User Story 1 (`Button`, `Button Group`, `Badge`, `Label` + `Separator`) builds and passes all unit tests independently.

---

## Phase 4: User Story 2 — Layout, Structure & Feedback Primitives (`Skeleton`, `Spinner`, `Kbd`, `Aspect Ratio`) (Priority: P2)

**Goal**: Deliver zero-dependency structural and loading primitives (`Skeleton`, `Spinner`, `Kbd`, `Aspect Ratio`) with reduced-motion and accessible status semantics.

**Independent Test**: Run `ng test lk --watch=false` for `skeleton`, `spinner`, `kbd`, and `aspect-ratio` specs; verify `aria-hidden="true"`, `role="status"`, `motion-safe:*` classes, `data-slot`, and `aspect-ratio` fallback.

### Tests for User Story 2

- [x] T016 [P] [US2] Write unit tests for `LkSkeleton` (`data-slot="skeleton"`, `aria-hidden="true"`, `motion-safe:animate-pulse`, `cn()` override) in `projects/lk/src/lib/components/skeleton/skeleton.spec.ts`
- [x] T017 [P] [US2] Write unit tests for `LkSpinner` (`role="status"`, default `aria-label="Loading"`, custom `ariaLabel`, `motion-safe:animate-spin`) in `projects/lk/src/lib/components/spinner/spinner.spec.ts`
- [x] T018 [P] [US2] Write unit tests for `LkKbd` and `LkKbdGroup` (`data-slot="kbd"`, `data-slot="kbd-group"`, `cn()` override) in `projects/lk/src/lib/components/kbd/kbd.spec.ts`
- [x] T019 [P] [US2] Write unit tests for `LkAspectRatio` (`data-slot="aspect-ratio"`, `style.aspect-ratio`, invalid `0`/`-1`/`NaN` fallback to `1`) in `projects/lk/src/lib/components/aspect-ratio/aspect-ratio.spec.ts`

### Implementation for User Story 2

- [x] T020 [P] [US2] Implement `LkSkeleton` (`lk-skeleton`) in `projects/lk/src/lib/components/skeleton/skeleton.ts` and `projects/lk/src/lib/components/skeleton/index.ts`
- [x] T021 [P] [US2] Implement `LkSpinner` (`lk-spinner` using `lucide-angular` `Loader2Icon`) in `projects/lk/src/lib/components/spinner/spinner.ts` and `projects/lk/src/lib/components/spinner/index.ts`
- [x] T022 [P] [US2] Implement `LkKbd` (`kbd[lkKbd]`) and `LkKbdGroup` (`lk-kbd-group, [lkKbdGroup]`) in `projects/lk/src/lib/components/kbd/kbd.ts` and `projects/lk/src/lib/components/kbd/index.ts`
- [x] T023 [P] [US2] Implement `LkAspectRatio` (`lk-aspect-ratio`) in `projects/lk/src/lib/components/aspect-ratio/aspect-ratio.ts` and `projects/lk/src/lib/components/aspect-ratio/index.ts`
- [x] T024 [US2] Export `skeleton`, `spinner`, `kbd`, and `aspect-ratio` barrels from `projects/lk/src/public-api.ts` and verify `ng test lk --watch=false` + `ng build lk`

**Checkpoint**: User Stories 1 and 2 build and pass all unit tests independently.

---

## Phase 5: User Story 3 — Bidirectionality & Composite Content Primitives (`Direction`, `Empty`, `Item`) (Priority: P2)

**Goal**: Deliver signal-based `[lkDirection]` DI provider, 6-part `Empty` state primitive, and 10-part `Item` list/row layout primitive.

**Independent Test**: Run `ng test lk --watch=false` for `direction`, `empty`, and `item` specs; verify hierarchical DI direction overrides, SSR-safe fallback, and all `Empty`/`Item` slots and variants.

### Tests for User Story 3

- [x] T025 [P] [US3] Write unit tests for `LkDirection` & `injectDirection()` (`dir` attribute, nested RTL/LTR override isolation, default `'ltr'` fallback) in `projects/lk/src/lib/components/direction/direction.spec.ts`
- [x] T026 [P] [US3] Write unit tests for `LkEmpty` & sub-parts (`empty`, `empty-header`, `empty-icon` + `variant`, `empty-title`, `empty-description`, `empty-content`) in `projects/lk/src/lib/components/empty/empty.spec.ts`
- [x] T027 [P] [US3] Write unit tests for `LkItemGroup`, `LkItem`, `LkItemSeparator`, and all 7 inner `Item*` sub-parts (`role="list"`, `variant`/`size` attrs, `[lkItem]` on `<a>`, `ItemMedia` variants) in `projects/lk/src/lib/components/item/item.spec.ts`

### Implementation for User Story 3

- [x] T028 [P] [US3] Implement `LkDirection`, `LK_DIRECTION`, `injectDirection()`, and `TextDirection` in `projects/lk/src/lib/components/direction/direction.ts` and `projects/lk/src/lib/components/direction/index.ts`
- [x] T029 [P] [US3] Implement `LkEmpty`, `LkEmptyHeader`, `LkEmptyMedia`, `LkEmptyTitle`, `LkEmptyDescription`, `LkEmptyContent`, and `emptyMediaVariants` in `projects/lk/src/lib/components/empty/empty.ts` and `projects/lk/src/lib/components/empty/index.ts`
- [x] T030 [P] [US3] Implement `LkItemGroup`, `LkItemSeparator`, `LkItem`, `LkItemMedia`, `LkItemContent`, `LkItemTitle`, `LkItemDescription`, `LkItemActions`, `LkItemHeader`, `LkItemFooter`, `itemVariants`, and `itemMediaVariants` in `projects/lk/src/lib/components/item/item.ts` and `projects/lk/src/lib/components/item/index.ts`
- [x] T031 [US3] Export `direction`, `empty`, and `item` barrels from `projects/lk/src/public-api.ts` and verify `ng test lk --watch=false` + `ng build lk`

**Checkpoint**: All 12 library primitives build and pass 100% of unit tests.

---

## Phase 6: User Story 4 — Component Documentation & Interactive Showcases (Priority: P3)

**Goal**: Document all 12 components under `projects/docs/src/app/docs/components/` with live NgDoc demos and zero internal stage references.

**Independent Test**: Run `ng build docs` and verify all 12 pages compile cleanly with interactive demos and zero "Stage 0"/"Stage 1" strings in `projects/docs/src/app/docs/components/`.

- [x] T032 [P] [US4] Create NgDoc page + live demo(s) for `Button` in `projects/docs/src/app/docs/components/button/`
- [x] T033 [P] [US4] Create NgDoc page + live demo(s) for `Button Group` in `projects/docs/src/app/docs/components/button-group/`
- [x] T034 [P] [US4] Create NgDoc page + live demo(s) for `Badge` in `projects/docs/src/app/docs/components/badge/`
- [x] T035 [P] [US4] Create NgDoc page + live demo(s) for `Label` in `projects/docs/src/app/docs/components/label/`
- [x] T036 [P] [US4] Create NgDoc page + live demo(s) for `Separator` in `projects/docs/src/app/docs/components/separator/`
- [x] T037 [P] [US4] Create NgDoc page + live demo(s) for `Skeleton` in `projects/docs/src/app/docs/components/skeleton/`
- [x] T038 [P] [US4] Create NgDoc page + live demo(s) for `Spinner` in `projects/docs/src/app/docs/components/spinner/`
- [x] T039 [P] [US4] Create NgDoc page + live demo(s) for `Kbd` in `projects/docs/src/app/docs/components/kbd/`
- [x] T040 [P] [US4] Create NgDoc page + live demo(s) for `Aspect Ratio` in `projects/docs/src/app/docs/components/aspect-ratio/`
- [x] T041 [P] [US4] Create NgDoc page + live demo(s) for `Direction` in `projects/docs/src/app/docs/components/direction/`
- [x] T042 [P] [US4] Create NgDoc page + live demo(s) for `Empty` in `projects/docs/src/app/docs/components/empty/`
- [x] T043 [P] [US4] Create NgDoc page + live demo(s) for `Item` in `projects/docs/src/app/docs/components/item/`
- [x] T044 [US4] Run `ng build docs` via `terminal-runner` and verify zero internal stage references in `projects/docs/src/app/docs/components/`

---

## Phase 7: Polish, Accessibility Gate & Verification

**Purpose**: Run static A11Y gate, fresh-context verification, update roadmap status, and ensure clean full-workspace build/test pass.

- [x] T045 Run `buddhi scripts verify-a11y` via `terminal-runner` across `projects/lk/src/lib/components/` and `projects/docs/src/app/docs/components/`, fixing any CRITICAL/HIGH findings
- [x] T046 Perform `fresh-context` accessibility verification via an unprimed subagent and record release evidence in `REPORT.md` (and `A11Y-DECISIONS.md` if applicable)
- [x] T047 [P] Mark Stage 1 checkboxes `[x]` in `.buddhi/COMPONENTS.md` and refresh code graph / OKF docs if needed
- [x] T048 Run final verification (`ng test lk --watch=false`, `ng build lk`, `ng build docs`) via `terminal-runner`

---

## Dependencies & Execution Order

- **Phase 1 (Setup)** → **Phase 2 (Foundational `Separator` + contrast check)** → **Phase 3 (US1)**, **Phase 4 (US2)**, **Phase 5 (US3)** (can proceed in parallel or sequentially P1 → P2) → **Phase 6 (US4 Docs)** → **Phase 7 (Polish & A11Y Gate)**.
- Within each user story, test tasks (`*.spec.ts`) are parallelizable (`[P]`) and independent component files are parallelizable (`[P]`), converging on `projects/lk/src/public-api.ts` exports and slice verification.
