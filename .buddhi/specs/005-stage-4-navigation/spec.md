# Feature Specification: Stage 4 — Navigation & Layout (12 Components)

**Feature Branch**: `005-stage-4-navigation`

**Created**: 2026-12-04

**Status**: Draft

**Input**: User description: "Stage 4 — Navigation & Layout (12 Components) as specified in .buddhi/COMPONENTS.md, referring to Shadcn project at .ref/ui"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Disclosure & Tabbed Content (Priority: P1)

Application developers can organize progressive disclosure and switched content views using **Accordion** (`#37`), **Collapsible** (`#38`), and **Tabs** (`#39`). `Accordion` wraps native `<details>` / `<summary>` (leveraging native `[name]` grouping for single-open mode or independent items for multiple-open mode) with animated content expand/collapse, `AccordionTrigger`, `AccordionContent`, and rotating chevron indicators. `Collapsible` wraps native `<details>` / `<summary>` with controlled `open` `model()` state and `CollapsibleTrigger` / `CollapsibleContent` slots. `Tabs` renders native `<button role="tab">` triggers and `role="tabpanel"` panels with roving `tabindex` keyboard navigation, supporting both `horizontal` (default) and `vertical` orientations and `default` / `line` list variants.

**Why this priority**: Disclosure panels and tabbed interfaces are foundational navigation primitives used across settings pages, forms, documentation, and dashboards, and they rely purely on native HTML + signals without overlay complexity.

**Independent Test**: Can be fully tested in isolation by rendering `Accordion` (`single` and `multiple`), `Collapsible` (controlled and uncontrolled), and `Tabs` (`horizontal`/`vertical`, `default`/`line`) in Vitest (`ng test lk --watch=false`) and NgDoc demos, verifying `<details>` open state, `aria-expanded` / `aria-selected` / `aria-controls` / `aria-labelledby`, and arrow-key roving focus across tabs.

**Acceptance Scenarios**:

1. **Given** an `Accordion` configured with `type="single"` (with optional `collapsible`) or `type="multiple"`, **When** a user activates an `AccordionTrigger`, **Then** the corresponding `<details>` item opens (and in `single` mode, any previously open sibling item closes), updates `data-state="open"`, and rotates the chevron indicator.
2. **Given** a `Collapsible` bound to an `open` `model()` signal, **When** the user clicks `CollapsibleTrigger` or programmatic state changes, **Then** `CollapsibleContent` expands or collapses in sync with the `open` model and preserves native `<details>`/`<summary>` semantics.
3. **Given** a `Tabs` group with `orientation="horizontal"` or `"vertical"` and `TabsList` `variant="default"` or `"line"`, **When** the user presses `ArrowRight`/`ArrowLeft` (horizontal) or `ArrowDown`/`ArrowUp` (vertical), `Home`, or `End`, **Then** focus moves across enabled `TabsTrigger` buttons via roving `tabindex` and activates the selected `TabsContent` panel.

---

### User Story 2 - Wayfinding & Page Navigation (Priority: P2)

Developers can render hierarchical location trails and paginated list navigation using **Breadcrumb** (`#40`) and **Pagination** (`#41`). `Breadcrumb` renders a semantic `<nav aria-label="breadcrumb">` containing an ordered list (`<ol>`) of `BreadcrumbItem`, `BreadcrumbLink` (supporting both `href` and Angular `RouterLink`), `BreadcrumbPage` (`aria-current="page"`), `BreadcrumbSeparator` (defaulting to a chevron icon), and `BreadcrumbEllipsis` for collapsed middle segments. `Pagination` renders a semantic `<nav role="navigation" aria-label="pagination">` with `PaginationContent`, `PaginationItem`, `PaginationLink` (with `isActive` and `size` variants), `PaginationPrevious`, `PaginationNext`, and `PaginationEllipsis`, supporting both `RouterLink` navigation and `(click)` handlers.

**Why this priority**: Breadcrumbs and pagination are pure semantic HTML navigation landmarks that integrate directly with `lkButton` variants and Angular routing without requiring overlay positioning.

**Independent Test**: Can be tested independently by rendering `Breadcrumb` and `Pagination` in Vitest and NgDoc demos, verifying semantic `<nav>` / `<ol>` / `<ul>` landmark roles, `aria-current="page"` on active items, `sr-only` labels on ellipses, and click/router activation on links and previous/next controls.

**Acceptance Scenarios**:

1. **Given** a `Breadcrumb` with `BreadcrumbLink` items, a `BreadcrumbEllipsis`, and a terminal `BreadcrumbPage`, **When** rendered, **Then** it exposes `<nav aria-label="breadcrumb">`, marks separators `aria-hidden="true"`, and sets `aria-current="page"` and `aria-disabled="true"` on the current page item.
2. **Given** a `Pagination` with `PaginationPrevious`, numbered `PaginationLink` items, `PaginationEllipsis`, and `PaginationNext`, **When** a page item has `isActive="true"`, **Then** it renders with outline button styling and `aria-current="page"`, while clicking `PaginationPrevious` or `PaginationNext` triggers navigation/events cleanly.

---

### User Story 3 - Menus & Mega-Menu Navigation (Priority: P3)

Developers can build application menus, right-click context menus, desktop menu bars, and rich mega-menus using **Dropdown Menu** (`#42`), **Context Menu** (`#43`), **Menubar** (`#44`), and **Navigation Menu** (`#45`). `Dropdown Menu`, `Context Menu`, and `Menubar` are powered by `@angular/cdk/menu` and `@angular/cdk/overlay`, providing shared menu item primitives (`Item` with `default`/`destructive` variants and `inset`, `CheckboxItem`, `RadioGroup`/`RadioItem`, `Sub`/`SubTrigger`/`SubContent`, `Label`, `Separator`, `Shortcut`, and `Group`) with keyboard navigation, typeahead, and collision-aware overlay positioning. `Navigation Menu` uses `@angular/cdk/overlay` and roving focus to provide horizontal top-level navigation items (`NavigationMenuTrigger`, `NavigationMenuLink`, `NavigationMenuContent`, `NavigationMenuIndicator`, and `NavigationMenuViewport`) with animated viewport transitions (or inline popover positioning when `viewport="false"`).

**Why this priority**: Command menus and mega-menus require nested submenu focus management, right-click coordinate positioning, and roving keyboard navigation that `@angular/cdk/menu` and `@angular/cdk/overlay` solve reliably across browsers.

**Independent Test**: Can be tested independently in Vitest and NgDoc demos by opening `Dropdown Menu` on click, `Context Menu` on `contextmenu` (and touch long-press), `Menubar` across multiple top-level triggers, and `Navigation Menu` on hover/click/keyboard, verifying item selection, checkbox/radio state toggling, submenu opening, `ESC`/outside-click dismissal, and arrow-key navigation.

**Acceptance Scenarios**:

1. **Given** a `Dropdown Menu` trigger with `DropdownMenuItem`, `DropdownMenuCheckboxItem`, `DropdownMenuRadioGroup`, and `DropdownMenuSub`, **When** the user opens the menu and navigates via arrow keys or clicks items, **Then** checkbox/radio states toggle, submenus open beside the parent item, and `ESC` or outside click closes the overlay and restores focus.
2. **Given** a `Context Menu` attached to a target region, **When** the user right-clicks (`contextmenu` event) inside the region, **Then** the menu opens at the pointer coordinates with full keyboard navigation and dismisses on item activation, `ESC`, or outside click.
3. **Given** a `Menubar` with multiple `MenubarMenu` triggers, **When** one menu is open and the user presses `ArrowRight` or `ArrowLeft` (or hovers another trigger while open), **Then** focus and the active menu switch smoothly to the adjacent menu bar item.
4. **Given** a `Navigation Menu` with `viewport="true"` (default) or `viewport="false"`, **When** a user activates or hovers a `NavigationMenuTrigger`, **Then** the corresponding `NavigationMenuContent` displays inside the animated viewport (or anchored below the trigger when `viewport="false"`) and closes on `ESC` or outside click.

---

### User Story 4 - Scroll Containers, Split Panes & Application Sidebar (Priority: P4)

Developers can construct scrollable regions, resizable split-pane layouts, and responsive application shells using **Scroll Area** (`#46`), **Resizable** (`#47`), and **Sidebar** (`#48`). `Scroll Area` wraps native `overflow: auto` viewports with custom-styled vertical and horizontal overlay scrollbars (`ScrollBar`), corner alignment, and focus-visible ring support. `Resizable` provides `ResizablePanelGroup` (`horizontal` / `vertical`), `ResizablePanel` (with `defaultSize`, `minSize`, `maxSize`, `collapsible`, and percentage signal state), and `ResizableHandle` (with optional `withHandle` grip, pointer drag resizing, and keyboard arrow-key increments). `Sidebar` integrates `LkMobileService` (`use-mobile`), `LkSheet` (`<dialog>`), and `LkTooltip` into a full application shell (`SidebarProvider`, `Sidebar`, `SidebarInset`, `SidebarTrigger`, `SidebarRail`, `SidebarHeader`/`Content`/`Footer`, `SidebarGroup*`, `SidebarMenu*`, `SidebarMenuSkeleton`, `SidebarMenuSub*`) supporting `left`/`right` sides, `sidebar`/`floating`/`inset` variants, `offcanvas`/`icon`/`none` collapsible modes, `Cmd+B` / `Ctrl+B` keyboard toggle, and SSR-safe cookie (`sidebar_state`) + optional `localStorage` persistence.

**Why this priority**: Layout shells, split panes, and custom scrollbars compose earlier primitives (`Sheet`, `Tooltip`, `Separator`, `Skeleton`, `Input`, `Button`, `use-mobile`) into complete application-level chrome.

**Independent Test**: Can be tested independently by scrolling `Scroll Area` viewports, dragging and arrow-keying `ResizableHandle` between panels, and toggling `Sidebar` across desktop (`offcanvas`, `icon`, `none`) and mobile (`Sheet`) viewports in Vitest and NgDoc demos.

**Acceptance Scenarios**:

1. **Given** a `Scroll Area` with overflowing content and vertical/horizontal `ScrollBar`s, **When** content overflows or scrolls, **Then** native scrolling remains smooth, custom overlay scrollbars reflect scroll thumb position/size, and keyboard focus on the viewport shows the `--ring` focus outline.
2. **Given** a `ResizablePanelGroup` (`horizontal` or `vertical`) with two `ResizablePanel`s separated by a `ResizableHandle`, **When** the user drags the handle or presses arrow keys (`ArrowLeft`/`ArrowRight` or `ArrowUp`/`ArrowDown`) while the handle is focused, **Then** panel percentage sizes update in real time within `[minSize, maxSize]` constraints and update `aria-valuenow`.
3. **Given** a `SidebarProvider` wrapping a `Sidebar` (`collapsible="icon"` or `"offcanvas"`), **When** the user clicks `SidebarTrigger`, clicks `SidebarRail`, or presses `Cmd+B` / `Ctrl+B`, **Then** the desktop sidebar toggles between `expanded` and `collapsed` states, persists `sidebar_state` via SSR-safe cookie (and optional `localStorage`), and shows `LkTooltip`s on `SidebarMenuButton`s only when collapsed on desktop.
4. **Given** a `Sidebar` on a mobile viewport (`LkMobileService.isMobile() === true`), **When** `SidebarTrigger` is activated, **Then** the sidebar opens inside an `LkSheet` (`<dialog>`) drawer instead of the desktop fixed/collapsible rail.

---

### User Story 5 - Library Exports, NgDoc Showcase & Automated Verification (Priority: P5)

Library consumers and contributors can import all 12 Stage 4 components and supporting services/types from `lk` (`projects/lk/src/public-api.ts`), browse interactive NgDoc pages (`ng-doc.page.ts`, `index.md`, and live demo components) in `projects/docs`, and validate the entire stage with `ng build lk`, `ng build docs`, and `ng test lk --watch=false`.

**Why this priority**: Public barrel exports, NgDoc documentation, and passing build/test suites are required to ship Stage 4 at the same production quality bar as Stages 1–3.

**Independent Test**: Can be verified by running `ng build lk`, `ng build docs`, and `ng test lk --watch=false`, confirming zero compilation errors and 100% passing Vitest suites across all 12 Stage 4 components.

**Acceptance Scenarios**:

1. **Given** the `projects/lk` library, **When** `ng build lk` and `ng test lk --watch=false` run, **Then** all 12 Stage 4 components and `LkSidebarService` export cleanly from `projects/lk/src/public-api.ts`, compile without errors, and pass all unit tests.
2. **Given** `projects/docs`, **When** `ng build docs` runs, **Then** each of the 12 Stage 4 components has an NgDoc page with live interactive examples covering variants, orientations, collapsible modes, and keyboard interactions.

---

### Edge Cases

- What happens when `Accordion` or `Collapsible` is rendered in SSR or `jsdom` with `[name]` grouping? Native `<details>` elements must synchronize their Angular `open` signal/model state on `toggle` events without throwing if Web Animations API (`element.animate`) is unavailable.
- What happens when `Breadcrumb` or `Pagination` links are used with static `href`, Angular `RouterLink`, or `(click)` callbacks? Directives/components must support both standard anchor navigation and Angular Router links without forcing `Router` injection when routing is not configured.
- What happens when `Context Menu` is triggered near the right or bottom edge of the viewport, or on touch devices? `@angular/cdk/overlay` flexible connected positioning must flip/shift the menu to stay within the viewport, and touch long-press or `contextmenu` events must open the menu cleanly.
- What happens when `Navigation Menu` has `viewport="false"` or when the user moves the pointer diagonally from trigger to `NavigationMenuContent`? A brief hover close delay prevents premature dismissal during diagonal pointer travel, and `viewport="false"` renders each item's content inline below its trigger.
- What happens when `ResizablePanelGroup` has panels whose `minSize` constraints sum close to 100% or a panel is `collapsible`? Dragging past the collapse threshold collapses the panel to `collapsedSize` (default `0`), and `minSize`/`maxSize` bounds are strictly enforced without negative or >100% sizes.
- What happens when `SidebarProvider` runs during SSR (`isPlatformBrowser` is false) or `document.cookie` is restricted? Cookie and `localStorage` reads/writes must be guarded by platform/browser checks so SSR renders `defaultOpen` cleanly without `ReferenceError` or hydration mismatch.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide **Accordion** (`#37`) using native `<details>` and `<summary>` elements with `single` (using `[name]` or coordinated state + `collapsible` toggle) and `multiple` modes, animated expand/collapse, and rotating chevron icon.
- **FR-002**: System MUST provide **Collapsible** (`#38`) using native `<details>` / `<summary>` with controlled `open` `model()` synchronization, `disabled` state, and `CollapsibleTrigger` / `CollapsibleContent` primitives.
- **FR-003**: System MUST provide **Tabs** (`#39`) with native `<button role="tab">` and `role="tabpanel"` elements, roving `tabindex` keyboard navigation (`ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown`/`Home`/`End`), `horizontal` / `vertical` orientations, and `default` / `line` list variants.
- **FR-004**: System MUST provide **Breadcrumb** (`#40`) with semantic `<nav aria-label="breadcrumb">` and `<ol>`, `BreadcrumbLink` (`href` and `RouterLink` compatible), `BreadcrumbPage` (`aria-current="page"`), `BreadcrumbSeparator`, and `BreadcrumbEllipsis`.
- **FR-005**: System MUST provide **Pagination** (`#41`) with semantic `<nav role="navigation" aria-label="pagination">`, `PaginationLink` (`isActive`, `size`, `RouterLink` and `(click)` compatible), `PaginationPrevious`, `PaginationNext`, and `PaginationEllipsis`.
- **FR-006**: System MUST provide **Dropdown Menu** (`#42`) built on `@angular/cdk/menu` and `@angular/cdk/overlay`, supporting `DropdownMenuTrigger`, `DropdownMenuContent` (`sideOffset`, `align`), `DropdownMenuItem` (`default`/`destructive`, `inset`), `DropdownMenuCheckboxItem`, `DropdownMenuRadioGroup`/`RadioItem`, `DropdownMenuSub`/`SubTrigger`/`SubContent`, `DropdownMenuLabel`, `DropdownMenuSeparator`, `DropdownMenuShortcut`, and `DropdownMenuGroup`.
- **FR-007**: System MUST provide **Context Menu** (`#43`) built on `@angular/cdk/menu` and `@angular/cdk/overlay`, opening at pointer coordinates on `contextmenu` (right-click) with full submenu, checkbox, radio, label, separator, and shortcut support.
- **FR-008**: System MUST provide **Menubar** (`#44`) built on `@angular/cdk/menu` and `@angular/cdk/overlay`, supporting horizontal top-level `MenubarMenu` triggers, `ArrowLeft`/`ArrowRight` switching, hover-switching while open, and full submenu/checkbox/radio item primitives.
- **FR-009**: System MUST provide **Navigation Menu** (`#45`) built on `@angular/cdk/overlay` with roving focus, `NavigationMenuList`, `NavigationMenuItem`, `NavigationMenuTrigger`, `NavigationMenuContent`, `NavigationMenuLink`, `NavigationMenuIndicator`, and animated `NavigationMenuViewport` (plus `viewport="false"` inline fallback).
- **FR-010**: System MUST provide **Scroll Area** (`#46`) wrapping native `overflow: auto` viewports with custom-styled vertical and horizontal overlay `ScrollBar` indicators, corner handling, and `--ring` focus-visible styling.
- **FR-011**: System MUST provide **Resizable** (`#47`) with `ResizablePanelGroup` (`horizontal` / `vertical`), `ResizablePanel` (`defaultSize`, `minSize`, `maxSize`, `collapsible`, `collapsedSize`, percentage signals), and `ResizableHandle` (`withHandle`, pointer drag, and keyboard arrow resizing with `role="separator"` and `aria-valuenow`/`aria-valuemin`/`aria-valuemax`).
- **FR-012**: System MUST provide **Sidebar** (`#48`) composed of `SidebarProvider`, `LkSidebarService` (`useSidebar`), `Sidebar`, `SidebarInset`, `SidebarTrigger`, `SidebarRail`, `SidebarHeader`/`Content`/`Footer`, `SidebarGroup*`, `SidebarInput`, `SidebarSeparator`, `SidebarMenu*`, `SidebarMenuSkeleton`, and `SidebarMenuSub*`, supporting `side` (`left`/`right`), `variant` (`sidebar`/`floating`/`inset`), `collapsible` (`offcanvas`/`icon`/`none`), mobile `LkSheet` integration via `LkMobileService`, `Cmd+B`/`Ctrl+B` shortcut, and SSR-safe cookie (`sidebar_state`) + optional `localStorage` persistence.
- **FR-013 (Accessibility — A11Y)**: All 12 Stage 4 components MUST conform to WCAG 2.2 AA / EN 301 549 per `.agents/skills/a11y/SKILL.md` and `DESIGN.md`: full keyboard operability (roving tabindex, `ESC` dismissal, arrow-key resizing/navigation), unbroken `:focus-visible` `--ring` outlines, verified `oklch` token contrast (>=4.5:1 text, >=3:1 UI/focus indicators), and accurate ARIA roles/states (`aria-expanded`, `aria-selected`, `aria-controls`, `aria-current="page"`, `role="separator"`, `role="menu"`/`menuitem`/`menuitemcheckbox`/`menuitemradio`).
- **FR-014 (Design Tokens & Angular 22 Idioms)**: All components MUST use `DESIGN.md` semantic `oklch` CSS variables, `cn(...)` (`clsx` + `tailwind-merge`) host class bindings, Angular 22 signal primitives (`input()`, `output()`, `model()`, `computed()`, `inject()`), and zero `ngClass` / `ngStyle`.
- **FR-015 (Documentation & Exports)**: All 12 components and public services/types MUST be exported from `projects/lk/src/public-api.ts` and documented with NgDoc pages and live demos in `projects/docs`.

### Key Entities

- **SidebarState**: Represents sidebar expansion (`open`, `openMobile`, `state: 'expanded' | 'collapsed'`, `isMobile`, `side`, `variant`, `collapsible`) managed by `LkSidebarService` and persisted via `sidebar_state` cookie (and optional `localStorage`).
- **ResizableLayout**: Represents panel size percentages (`number[]`), active drag state, orientation (`horizontal` | `vertical`), and panel constraints (`minSize`, `maxSize`, `collapsible`, `collapsedSize`).
- **TabSelection**: Represents active tab value (`model<string>()`), orientation (`horizontal` | `vertical`), and registered tab triggers/panels for roving focus and ARIA linkage.
- **MenuItemState**: Represents checked (`boolean`), radio group value (`string`), disabled (`boolean`), and `default` / `destructive` variant state across `Dropdown Menu`, `Context Menu`, and `Menubar`.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of the 12 Stage 4 components (`#37`–`#48`) are implemented, exported from `projects/lk/src/public-api.ts`, and pass `ng build lk` with zero errors.
- **SC-002**: 100% of Stage 4 Vitest unit test suites pass under `ng test lk --watch=false`, covering keyboard navigation, pointer/drag interactions, ARIA attributes, and SSR-safe persistence.
- **SC-003**: 100% of the 12 components have NgDoc documentation pages (`ng-doc.page.ts`, `index.md`, and live Angular demos) in `projects/docs`, and `ng build docs` completes with zero errors.
- **SC-004**: Static accessibility verification (`buddhi scripts verify-a11y`) and `DESIGN.md` contrast checks pass with zero WCAG 2.2 AA violations across all 12 components in both light and `.dark` themes.
- **SC-005**: Keyboard-only users can operate every interactive Stage 4 component (accordions, collapsibles, tabs, menus, navigation menus, resizable handles, and sidebar toggle `Cmd+B`/`Ctrl+B`) without pointer input.

## Assumptions

- **Target Stack**: Angular 22 (`lk` library, selector prefix `lk`), Tailwind CSS v4 (`oklch` tokens in `projects/lk/src/styles/tokens.css`), `cva`, `clsx`, `tailwind-merge`, `lucide-angular`, and `@angular/cdk` (`^22.3.2`).
- **Existing Dependencies**: Stage 0–3 primitives (`LkButton`, `LkInput`, `LkSeparator`, `LkSkeleton`, `LkSheet`, `LkTooltip`, `LkMobileService`, `cn()`) are already present in `projects/lk` and will be reused rather than duplicated.
- **Persistence Scope**: `Sidebar` defaults to SSR-safe `document.cookie` (`sidebar_state`, 7-day `max-age`) matching Shadcn UI, with optional `localStorage` persistence configurable on `SidebarProvider`.
- **Browser & Test Environment**: Components must degrade gracefully in `jsdom` (Vitest) and SSR environments where `ResizeObserver`, Web Animations API, or `window.matchMedia` may be stubbed or absent.
