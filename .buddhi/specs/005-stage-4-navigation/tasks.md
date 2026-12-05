# Tasks: Stage 4 — Navigation & Layout (12 Components)

**Input**: Design documents from `.buddhi/specs/005-stage-4-navigation/`
**Prerequisites**: [plan.md](file:///C:/DevDojo/Buddhi/angular.lk/.buddhi/specs/005-stage-4-navigation/plan.md) (required), [spec.md](file:///C:/DevDojo/Buddhi/angular.lk/.buddhi/specs/005-stage-4-navigation/spec.md) (required for user stories)

**Tests**: Unit tests (`*.spec.ts` in Vitest / `jsdom`) are included for every component and service per `spec.md` (`SC-002`).

**Organization**: Tasks are grouped by user story (`US1`–`US5`) so each story is an independently testable slice.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (`US1`–`US5`)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Prepare shared CSS transitions and verify baseline library health before adding Stage 4 components.

- [x] T001 Add CSS `grid-template-rows` / `interpolate-size` accordion and collapsible expand/collapse transition utilities to `projects/lk/src/styles/tokens.css`
- [x] T002 [P] Verify baseline `ng build lk` and `ng test lk --watch=false` pass cleanly before Stage 4 changes

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Establish shared internal seams used across multiple Stage 4 components.

- [x] T003 [P] Create shared internal `cva` menu styles and item/label/separator/shortcut variant helpers in `projects/lk/src/lib/components/menu/menu-variants.ts` (reused by `Dropdown Menu`, `Context Menu`, and `Menubar`)
- [x] T004 [P] Implement `LkSidebarService` (`open`, `openMobile`, `state`, `isMobile`, `toggleSidebar`, `Cmd+B`/`Ctrl+B` shortcut, SSR-safe `sidebar_state` cookie + optional `localStorage`) in `projects/lk/src/lib/services/sidebar.service.ts` and tests in `projects/lk/src/lib/services/sidebar.service.spec.ts`

**Checkpoint**: Foundation ready — user story implementation (`US1`–`US4`) can proceed in priority order or in parallel.

---

## Phase 3: User Story 1 — Disclosure & Tabbed Content (Priority: P1) 🎯 MVP

**Goal**: Deliver `Accordion` (`#37`), `Collapsible` (`#38`), and `Tabs` (`#39`) using native `<details>`/`<summary>` and `<button role="tab">` + `role="tabpanel"` with roving `tabindex`.

**Independent Test**: Run `ng test lk --watch=false` on `accordion.spec.ts`, `collapsible.spec.ts`, and `tabs.spec.ts`, verifying `<details>` open/close state, `single`/`multiple` accordion coordination, `Collapsible` `open` `model()`, and `Tabs` arrow-key/`Home`/`End` roving focus.

### Tests for User Story 1

- [x] T005 [P] [US1] Write unit tests for `LkAccordion` (`single`, `collapsible`, `multiple`, chevron rotation, `data-state`) in `projects/lk/src/lib/components/accordion/accordion.spec.ts`
- [x] T006 [P] [US1] Write unit tests for `LkCollapsible` (controlled `open` `model()`, `disabled`, trigger toggle) in `projects/lk/src/lib/components/collapsible/collapsible.spec.ts`
- [x] T007 [P] [US1] Write unit tests for `LkTabs` (`horizontal`/`vertical`, `default`/`line` variants, roving `tabindex`, `Arrow*`/`Home`/`End`, `aria-selected`/`aria-controls`/`aria-labelledby`) in `projects/lk/src/lib/components/tabs/tabs.spec.ts`

### Implementation for User Story 1

- [x] T008 [P] [US1] Implement `LkAccordion`, `LkAccordionItem`, `LkAccordionTrigger`, and `LkAccordionContent` (`<details>`/`<summary>`, `[name]`, coordinated signal state) in `projects/lk/src/lib/components/accordion/accordion.ts`
- [x] T009 [P] [US1] Implement `LkCollapsible`, `LkCollapsibleTrigger`, and `LkCollapsibleContent` (`<details>`/`<summary>`, controlled `open` `model()`) in `projects/lk/src/lib/components/collapsible/collapsible.ts`
- [x] T010 [P] [US1] Implement `LkTabs`, `LkTabsList` (`tabsListVariants`), `LkTabsTrigger`, and `LkTabsContent` (roving `tabindex`, `horizontal`/`vertical`, `default`/`line`) in `projects/lk/src/lib/components/tabs/tabs.ts`
- [x] T011 [US1] Verify `US1` unit tests pass and check keyboard navigation + `DESIGN.md` token usage for `Accordion`, `Collapsible`, and `Tabs`

**Checkpoint**: User Story 1 (`#37`–`#39`) is complete and independently verifiable.

---

## Phase 4: User Story 2 — Wayfinding & Page Navigation (Priority: P2)

**Goal**: Deliver `Breadcrumb` (`#40`) and `Pagination` (`#41`) with semantic `<nav>`/`<ol>`/`<ul>` landmarks, `aria-current="page"`, ellipsis collapse, and `href`/`RouterLink`/`(click)` support.

**Independent Test**: Run `ng test lk --watch=false` on `breadcrumb.spec.ts` and `pagination.spec.ts`, verifying `<nav aria-label>`, `aria-current="page"`, `aria-hidden="true"` separators, `sr-only` ellipsis text, and link/button activation.

### Tests for User Story 2

- [x] T012 [P] [US2] Write unit tests for `LkBreadcrumb` (`<nav aria-label="breadcrumb">`, `<ol>`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis`) in `projects/lk/src/lib/components/breadcrumb/breadcrumb.spec.ts`
- [x] T013 [P] [US2] Write unit tests for `LkPagination` (`<nav role="navigation" aria-label="pagination">`, `isActive` `aria-current="page"`, `PaginationPrevious`/`Next`, `PaginationEllipsis`) in `projects/lk/src/lib/components/pagination/pagination.spec.ts`

### Implementation for User Story 2

- [x] T014 [P] [US2] Implement `LkBreadcrumb`, `LkBreadcrumbList`, `LkBreadcrumbItem`, `LkBreadcrumbLink`, `LkBreadcrumbPage`, `LkBreadcrumbSeparator`, and `LkBreadcrumbEllipsis` in `projects/lk/src/lib/components/breadcrumb/breadcrumb.ts`
- [x] T015 [P] [US2] Implement `LkPagination`, `LkPaginationContent`, `LkPaginationItem`, `LkPaginationLink`, `LkPaginationPrevious`, `LkPaginationNext`, and `LkPaginationEllipsis` in `projects/lk/src/lib/components/pagination/pagination.ts`
- [x] T016 [US2] Verify `US2` unit tests pass and confirm `RouterLink` optional interop + landmark `aria-label` compliance

**Checkpoint**: User Story 2 (`#40`–`#41`) is complete and independently verifiable.

---

## Phase 5: User Story 3 — Menus & Mega-Menu Navigation (Priority: P3)

**Goal**: Deliver `Dropdown Menu` (`#42`), `Context Menu` (`#43`), `Menubar` (`#44`), and `Navigation Menu` (`#45`) powered by `@angular/cdk/menu` and `@angular/cdk/overlay`.

**Independent Test**: Run `ng test lk --watch=false` on `dropdown-menu.spec.ts`, `context-menu.spec.ts`, `menubar.spec.ts`, and `navigation-menu.spec.ts`, verifying trigger activation (`click`, `contextmenu`, hover/keyboard), checkbox/radio toggling, submenus, `NavigationMenuViewport` vs `viewport="false"`, and `ESC`/outside-click dismissal.

### Tests for User Story 3

- [x] T017 [P] [US3] Write unit tests for `LkDropdownMenu` (trigger, `Item` variants/`inset`, `CheckboxItem`, `RadioGroup`/`RadioItem`, `Sub`, `ESC`/outside-click) in `projects/lk/src/lib/components/dropdown-menu/dropdown-menu.spec.ts`
- [x] T018 [P] [US3] Write unit tests for `LkContextMenu` (right-click `contextmenu` trigger, checkbox/radio/submenus, `ESC` dismissal) in `projects/lk/src/lib/components/context-menu/context-menu.spec.ts`
- [x] T019 [P] [US3] Write unit tests for `LkMenubar` (horizontal `ArrowLeft`/`ArrowRight` menu switching, submenus, checkbox/radio items) in `projects/lk/src/lib/components/menubar/menubar.spec.ts`
- [x] T020 [P] [US3] Write unit tests for `LkNavigationMenu` (`viewport="true"` and `viewport="false"`, trigger chevron rotation, `active` link, `ESC` close, roving focus) in `projects/lk/src/lib/components/navigation-menu/navigation-menu.spec.ts`

### Implementation for User Story 3

- [x] T021 [P] [US3] Implement `LkDropdownMenu*` (`Trigger`, `Content`, `Group`, `Label`, `Item`, `CheckboxItem`, `RadioGroup`, `RadioItem`, `Separator`, `Shortcut`, `Sub`, `SubTrigger`, `SubContent`) using `@angular/cdk/menu` + `menu-variants.ts` in `projects/lk/src/lib/components/dropdown-menu/dropdown-menu.ts`
- [x] T022 [P] [US3] Implement `LkContextMenu*` (`Trigger`, `Content`, `Group`, `Label`, `Item`, `CheckboxItem`, `RadioGroup`, `RadioItem`, `Separator`, `Shortcut`, `Sub`, `SubTrigger`, `SubContent`) using `@angular/cdk/menu` + `menu-variants.ts` in `projects/lk/src/lib/components/context-menu/context-menu.ts`
- [x] T023 [P] [US3] Implement `LkMenubar*` (`Menubar`, `Menu`, `Trigger`, `Content`, `Group`, `Label`, `Item`, `CheckboxItem`, `RadioGroup`, `RadioItem`, `Separator`, `Shortcut`, `Sub`, `SubTrigger`, `SubContent`) using `@angular/cdk/menu` + `menu-variants.ts` in `projects/lk/src/lib/components/menubar/menubar.ts`
- [x] T024 [P] [US3] Implement `LkNavigationMenu*` (`NavigationMenu`, `List`, `Item`, `Trigger`, `Content`, `Link`, `Indicator`, `Viewport`, `navigationMenuTriggerStyle`) using `@angular/cdk/overlay` + `overlay-positions.ts` in `projects/lk/src/lib/components/navigation-menu/navigation-menu.ts`
- [x] T025 [US3] Verify `US3` unit tests pass and confirm CDK overlay cleanup + keyboard navigation across all 4 menu components

**Checkpoint**: User Story 3 (`#42`–`#45`) is complete and independently verifiable.

---

## Phase 6: User Story 4 — Scroll Containers, Split Panes & Application Sidebar (Priority: P4)

**Goal**: Deliver `Scroll Area` (`#46`), `Resizable` (`#47`), and `Sidebar` (`#48`) composing `LkSidebarService`, `LkMobileService`, `LkSheet`, `LkTooltip`, `LkSeparator`, `LkSkeleton`, `LkInput`, and `LkButton`.

**Independent Test**: Run `ng test lk --watch=false` on `scroll-area.spec.ts`, `resizable.spec.ts`, and `sidebar.spec.ts`, verifying scrollbar thumb updates, `ResizableHandle` pointer drag + arrow-key resizing within `[minSize, maxSize]`, and `Sidebar` `offcanvas`/`icon`/`none` modes + mobile `LkSheet` + `Cmd+B` shortcut.

### Tests for User Story 4

- [x] T026 [P] [US4] Write unit tests for `LkScrollArea` (`vertical`/`horizontal` `ScrollBar`, scroll sync, `ResizeObserver` guard, focus ring) in `projects/lk/src/lib/components/scroll-area/scroll-area.spec.ts`
- [x] T027 [P] [US4] Write unit tests for `LkResizable` (`horizontal`/`vertical` `ResizablePanelGroup`, `minSize`/`maxSize` clamping, `collapsible`, pointer drag, keyboard `Arrow*`/`Home`/`End`/`Enter` on `role="separator"`) in `projects/lk/src/lib/components/resizable/resizable.spec.ts`
- [x] T028 [P] [US4] Write unit tests for `LkSidebar*` (`SidebarProvider`, `side`, `variant`, `collapsible="offcanvas"|"icon"|"none"`, mobile `LkSheet`, `SidebarRail`, `SidebarMenuButton` collapsed `LkTooltip`) in `projects/lk/src/lib/components/sidebar/sidebar.spec.ts`

### Implementation for User Story 4

- [x] T029 [P] [US4] Implement `LkScrollArea` and `LkScrollBar` (`vertical`/`horizontal`, native `overflow: auto` + overlay scrollbars) in `projects/lk/src/lib/components/scroll-area/scroll-area.ts`
- [x] T030 [P] [US4] Implement `LkResizablePanelGroup`, `LkResizablePanel`, and `LkResizableHandle` (`withHandle`, pointer drag + keyboard `role="separator"` resizing) in `projects/lk/src/lib/components/resizable/resizable.ts`
- [x] T031 [US4] Implement `LkSidebarProvider`, `LkSidebar`, `LkSidebarTrigger`, `LkSidebarRail`, `LkSidebarInset`, `LkSidebarInput`, `LkSidebarHeader`/`Footer`/`Separator`/`Content`, `LkSidebarGroup*`, `LkSidebarMenu*`, `LkSidebarMenuSkeleton`, and `LkSidebarMenuSub*` (depends on T004) in `projects/lk/src/lib/components/sidebar/sidebar.ts`
- [x] T032 [US4] Verify `US4` unit tests pass and confirm SSR/`jsdom` safety for `ResizeObserver`, `matchMedia`, `document.cookie`, and `localStorage`

**Checkpoint**: User Story 4 (`#46`–`#48`) is complete and independently verifiable.

---

## Phase 7: User Story 5 — Library Exports, NgDoc Showcase & Verification (Priority: P5)

**Goal**: Export all 12 Stage 4 components and `LkSidebarService` from `lk`, document them with live NgDoc pages in `projects/docs`, and verify full workspace builds and tests.

**Independent Test**: Run `ng build lk`, `ng build docs`, and `ng test lk --watch=false` with zero errors.

- [x] T033 [US5] Export all 12 Stage 4 components, directives, types, variants, and `LkSidebarService` from `projects/lk/src/public-api.ts`
- [x] T034 [P] [US5] Create NgDoc pages (`ng-doc.page.ts`, `index.md`, live demos) for `Accordion`, `Collapsible`, and `Tabs` under `projects/docs/src/app/docs/components/` (`accordion/`, `collapsible/`, `tabs/`)
- [x] T035 [P] [US5] Create NgDoc pages (`ng-doc.page.ts`, `index.md`, live demos) for `Breadcrumb` and `Pagination` under `projects/docs/src/app/docs/components/` (`breadcrumb/`, `pagination/`)
- [x] T036 [P] [US5] Create NgDoc pages (`ng-doc.page.ts`, `index.md`, live demos) for `Dropdown Menu`, `Context Menu`, `Menubar`, and `Navigation Menu` under `projects/docs/src/app/docs/components/` (`dropdown-menu/`, `context-menu/`, `menubar/`, `navigation-menu/`)
- [x] T037 [P] [US5] Create NgDoc pages (`ng-doc.page.ts`, `index.md`, live demos) for `Scroll Area`, `Resizable`, and `Sidebar` under `projects/docs/src/app/docs/components/` (`scroll-area/`, `resizable/`, `sidebar/`)
- [x] T038 [US5] Run `ng build lk`, `ng build docs`, and `ng test lk --watch=false` via `terminal-runner` and verify 100% pass

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility governance, contrast verification, documentation sync, and final review.

- [x] T039 [P] Record Stage 4 A11Y pattern decisions (`Accordion`, `Tabs`, `ResizableHandle`, `Sidebar`) in `A11Y-DECISIONS.md`
- [x] T040 [P] Run `buddhi scripts verify-a11y` via `terminal-runner` and `check_contrast` on any new token/variant pairs (light + `.dark`)
- [x] T041 Run `fresh-context` unprimed subagent A11Y verification against Stage 4 components
- [x] T042 Run `/document-codebase` (or `buddhi generate`) and update `.buddhi/COMPONENTS.md` Stage 4 progress checkboxes

---

## Dependencies & Execution Order

- **Phase 1 (Setup)** → **Phase 2 (Foundational)** → **Phases 3–6 (US1–US4)** → **Phase 7 (US5 Exports & NgDoc)** → **Phase 8 (Polish & A11Y Gate)**.
- Within **US1–US4**, test tasks (`*.spec.ts`) and independent component files marked `[P]` can run in parallel.
- `T031` (`Sidebar`) depends on `T004` (`LkSidebarService`); `T021`–`T023` (`Dropdown Menu`, `Context Menu`, `Menubar`) depend on `T003` (`menu-variants.ts`).
- `T033`–`T037` (`public-api.ts` + NgDoc pages) depend on completion of the corresponding component implementations in `US1`–`US4`.
