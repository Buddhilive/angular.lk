---
description: "Task list for Stage 7 — Blocks & NgDoc Showcase Examples"
---

# Tasks: Stage 7 — Blocks & NgDoc Showcase Examples

**Input**: Design documents from `.buddhi/specs/008-stage-7-blocks/`
**Prerequisites**: `plan.md` (required), `spec.md` (required for user stories)

**Organization**: Tasks are grouped by user story (`US1` P1 MVP, `US2` P2, `US3` P3) so each story is independently implementable, buildable, and testable.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (`US1`, `US2`, `US3`)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Create Blocks NgDoc category, shared placeholder assets, and directory structure.

- [x] T001 [P] Create Blocks NgDoc category in `projects/docs/src/app/docs/blocks/ng-doc.category.ts`
- [x] T002 [P] Add local placeholder avatar and cover SVGs/images under `projects/docs/public/avatars/` and `projects/docs/public/placeholders/` so blocks and examples render with zero 404s

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Chrome-less fullscreen preview routing and `<iframe>`-backed `BlockPreviewComponent` required before any block showcase can render.

**⚠️ CRITICAL**: No User Story 1 or User Story 2 block pages can be verified until this phase is complete.

- [x] T003 Update `projects/docs/src/app/app.ts` and `projects/docs/src/app/app.html` to read route `data['fullscreen']` from `Router` events and bypass `<ng-doc-root>` (`<ng-doc-navbar>`, `<ng-doc-sidebar>`) when `fullscreen === true`
- [x] T004 Configure lazy-loaded `/blocks/preview/:name` child route group (`data: { fullscreen: true }`) in `projects/docs/src/app/app.routes.ts`
- [x] T005 Implement `BlockPreviewComponent` in `projects/docs/src/app/docs/blocks/shared/block-preview.component.ts` with `<iframe>` pointing to `/blocks/preview/<name>`, Desktop (`100%`) / Tablet (`768px`) / Mobile (`390px`) viewport toggles, theme sync, and "Open Fullscreen" link (`isPlatformBrowser` guarded for SSR)

**Checkpoint**: Foundation ready — `ng build docs` succeeds and `/blocks/preview/...` renders without NgDoc chrome.

---

## Phase 3: User Story 1 — Authentication Blocks (`login-01`..`05`, `signup-01`..`05`) (Priority: P1) 🎯 MVP

**Goal**: Port all 10 Shadcn v4 authentication blocks into `projects/docs/src/app/docs/blocks/` with NgDoc pages, inline iframe previews, and fullscreen routes.

**Independent Test**: Run `ng build docs`, open each of `login-01`..`05` and `signup-01`..`05` in NgDoc and at `/blocks/preview/<name>`, and verify keyboard-only form traversal and WCAG 2.2 AA contrast.

### Implementation for User Story 1

- [x] T006 [P] [US1] Port `login-01` and `login-02` standalone components, NgDoc pages (`ng-doc.page.ts`, `index.md`), and preview routes under `projects/docs/src/app/docs/blocks/login-01/` and `login-02/` (ref: `.ref/ui/apps/v4/registry/new-york-v4/blocks/login-01`, `login-02`)
- [x] T007 [P] [US1] Port `login-03`, `login-04`, and `login-05` standalone components, NgDoc pages, and preview routes under `projects/docs/src/app/docs/blocks/login-03/`..`login-05/`
- [x] T008 [P] [US1] Port `signup-01` and `signup-02` standalone components, NgDoc pages, and preview routes under `projects/docs/src/app/docs/blocks/signup-01/` and `signup-02/`
- [x] T009 [P] [US1] Port `signup-03`, `signup-04`, and `signup-05` standalone components, NgDoc pages, and preview routes under `projects/docs/src/app/docs/blocks/signup-03/`..`signup-05/`
- [x] T010 [US1] Register all 10 authentication block preview routes in `projects/docs/src/app/app.routes.ts`
- [x] T011 [US1] Verify US1: Run `ng build docs`, test keyboard navigation, `<label>` / `autocomplete` / `aria-invalid` semantics, `buddhi scripts contrast`, and `buddhi scripts verify-a11y` on `projects/docs/src/app/docs/blocks/{login,signup}-*`

**Checkpoint**: User Story 1 (MVP) is complete and independently verifiable — 10/10 auth blocks live in NgDoc and fullscreen.

---

## Phase 4: User Story 2 — Sidebar & Dashboard Blocks (`sidebar-01`..`16`, `dashboard-01`) (Priority: P2)

**Goal**: Port all 16 Shadcn v4 sidebar application shells (`sidebar-01`..`16`) and the full `dashboard-01` layout into `projects/docs/src/app/docs/blocks/`.

**Independent Test**: Open `sidebar-01`..`16` and `dashboard-01` inline and fullscreen, toggle sidebar collapse and mobile `<dialog>` sheet (`390px` viewport), and interact with `dashboard-01` chart time-range, tabs, and `LkTable` controls.

### Implementation for User Story 2

- [x] T012 [P] [US2] Port `sidebar-01`..`sidebar-04` (components, sub-components, data, `ng-doc.page.ts`, `index.md`) under `projects/docs/src/app/docs/blocks/sidebar-01/`..`sidebar-04/`
- [x] T013 [P] [US2] Port `sidebar-05`..`sidebar-08` under `projects/docs/src/app/docs/blocks/sidebar-05/`..`sidebar-08/`
- [x] T014 [P] [US2] Port `sidebar-09`..`sidebar-12` (including dual sidebar, calendar, file tree) under `projects/docs/src/app/docs/blocks/sidebar-09/`..`sidebar-12/`
- [x] T015 [P] [US2] Port `sidebar-13`..`sidebar-16` under `projects/docs/src/app/docs/blocks/sidebar-13/`..`sidebar-16/`
- [x] T016 [P] [US2] Port `dashboard-01` under `projects/docs/src/app/docs/blocks/dashboard-01/` using `LkSidebar`, `LkCard`, `LkChartContainer` (with `<details>` accessible data table + `role="status"` live region), `LkTabs`, `LkTable`, `LkPagination`, and Angular signals
- [x] T017 [US2] Register `sidebar-01`..`16` and `dashboard-01` preview routes in `projects/docs/src/app/app.routes.ts`
- [x] T018 [US2] Verify US2: Run `ng build docs`, verify mobile `<dialog>` sheet & collapse behavior, `dashboard-01` reactive chart/table updates, landmark `aria-label`s, `buddhi scripts contrast`, and `buddhi scripts verify-a11y`

**Checkpoint**: User Stories 1 and 2 are complete — all 27/27 blocks live in NgDoc and fullscreen.

---

## Phase 5: User Story 3 — NgDoc Live Component Examples (243 Examples) (Priority: P3)

**Goal**: Port all 243 non-`_registry.ts` example files from `.ref/ui/apps/v4/registry/new-york-v4/examples/` into their corresponding `projects/docs/src/app/docs/components/<component>/` NgDoc pages, preserving existing primary demos and adding all variants via `NgDocActions.demo(...)`.

**Independent Test**: Run a parity check confirming 243/243 examples are registered and referenced in `index.md`, and run `ng build docs` with zero errors.

### Implementation for User Story 3

- [x] T019 [P] [US3] Port **Foundations & Primitives** examples (`aspect-ratio`, `badge` [4], `button` [24], `button-group` [?], `direction`, `empty` [7], `item` [10], `kbd` [5], `label` [1], `separator` [1], `skeleton` [2], `spinner` [10]) into `projects/docs/src/app/docs/components/<name>/`
- [x] T020 [P] [US3] Port **Form Controls & Inputs** examples (`checkbox` [3], `field` [12], `form` [34], `input` [21], `input-group`, `input-otp`, `native-select` [4], `radio-group` [1], `select` [2], `slider` [1], `switch` [1], `textarea` [5], `toggle` [13], `toggle-group`) into `projects/docs/src/app/docs/components/<name>/` using Angular 22 Signal Forms / Reactive Forms
- [x] T021 [P] [US3] Port **Feedback & Overlays** examples (`alert` [3], `alert-dialog`, `dialog` [2], `drawer` [2], `hover-card` [1], `popover` [1], `progress` [1], `sheet` [2], `sonner` [2], `tooltip` [1]) into `projects/docs/src/app/docs/components/<name>/`
- [x] T022 [P] [US3] Port **Navigation & Layout** examples (`accordion` [1], `breadcrumb` [6], `collapsible` [1], `context-menu` [1], `dropdown-menu` [4], `menubar` [1], `navigation-menu` [1], `pagination` [1], `resizable` [4], `scroll-area` [2], `tabs` [1]) into `projects/docs/src/app/docs/components/<name>/`
- [x] T023 [P] [US3] Port **Data Display, Composite & Typography** examples (`avatar` [1], `calendar` [2], `card` [2], `carousel` [6], `chart` [6], `combobox` [4], `command` [2], `data-table` [1], `date-picker` [3], `mode-toggle` [1], `table` [1], `typography` [14]) into `projects/docs/src/app/docs/components/<name>/` (or `stage-0/theming` / `components/table` / `components/calendar` where appropriate)
- [x] T024 [US3] Run parity check script verifying 243/243 `.ref/ui/apps/v4/registry/new-york-v4/examples/` files are mapped, `ng build docs` passes, and `buddhi scripts verify-a11y` passes on updated component pages

**Checkpoint**: All 3 user stories complete — 27/27 blocks and 243/243 component examples ported and building cleanly.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final workspace verification, accessibility governance, and roadmap status update.

- [x] T025 Run full workspace verification via `terminal-runner`: `ng build lk`, `ng build docs`, and `ng test lk --watch=false`
- [ ] T026 Run browser smoke tests (`ng serve docs`) across sampled component pages and all 27 `/blocks/preview/<name>` routes (zero 404s, zero console errors, light/dark token parity)
- [x] T027 Run final A11Y static gate (`buddhi scripts verify-a11y`), contrast checks (`buddhi scripts contrast`), and unprimed subagent `fresh-context` verification; record findings in `REPORT.md` / `A11Y-DECISIONS.md`
- [x] T028 Update `.buddhi/COMPONENTS.md` Stage 7 checkboxes (`7.1`, `7.2`, `7.3`) to `[x]` and run `/document-codebase` if needed

---

## Dependencies & Execution Order

- **Phase 1 (Setup)** → **Phase 2 (Foundational)** → **Phase 3 (US1 MVP)**, **Phase 4 (US2)**, **Phase 5 (US3)**.
- **US1**, **US2**, and **US3** are independent once Phase 2 is complete (US3 doesn't even depend on Phase 2, though running Phase 2 first keeps `app.routes.ts` clean).
- Within each phase, tasks marked `[P]` touch distinct block/component directories and can be executed in parallel.
