# Feature Specification: Stage 5 — Data Display & Composite (8 Components + Charts)

**Feature Branch**: `006-stage-5-data`

**Created**: 2026-12-05

**Status**: Draft

**Input**: User description: "Stage 5 — Data Display & Composite (8 Components + Charts) as specified in .buddhi/COMPONENTS.md, referencing .ref/ui, using a full-featured charting library capable of porting all 71 charts and future data visualizations, with chart components grouped separately under Data Visualization in NgDoc documentation."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Core Data Display Primitives: Avatar, Card, and Table (Priority: P1)

Developers can compose user profiles, structured content cards, and responsive data tables using semantic `lk` components (`lk-avatar`, `lk-card`, `lk-table`) that mirror Shadcn UI v4 anatomy, variants, and styling tokens.

**Why this priority**: `Avatar`, `Card`, and `Table` are foundational data-display containers used across almost every application screen and inside higher-level blocks (dashboards, sidebars, chat messages, and chart cards). Implementing them first delivers an immediately usable MVP slice.

**Independent Test**: Can be fully tested by rendering `LkAvatar` (with image, fallback, badge, and group stack), `LkCard` (with header, title, description, action, content, and footer), and `LkTable` (with header, body, footer, row selection state, and caption) in unit tests and NgDoc demo pages.

**Acceptance Scenarios**:

1. **Given** an `LkAvatar` with an image source and fallback content, **When** the image fails to load or is still loading, **Then** the fallback content is displayed seamlessly within the sized container (`sm`, `default`, `lg`), and `LkAvatarGroup` overlaps sibling avatars with ring separation.
2. **Given** an `LkCard` with `LkCardHeader`, `LkCardTitle`, `LkCardDescription`, `LkCardAction`, `LkCardContent`, and `LkCardFooter`, **When** `LkCardAction` is present, **Then** the header grid automatically aligns the action to the top-right without breaking title/description alignment.
3. **Given** an `LkTable` with rows wider than the viewport, **When** rendered on a narrow screen, **Then** the table container scrolls horizontally without overflowing the page, and selected rows (`data-state="selected"`) display the `--muted` highlight.

---

### User Story 2 - Date Selection & Filterable Selection: Calendar and Combobox (Priority: P2)

Users can pick single dates, date ranges, or multiple dates using a keyboard-accessible `LkCalendar`, and search/filter single or multi-select option lists using `LkCombobox`.

**Why this priority**: `Calendar` and `Combobox` are essential interactive data-entry composites that integrate with Angular Signal Forms and Reactive Forms (`ControlValueAccessor`), enabling date pickers and searchable dropdowns.

**Independent Test**: Can be tested independently by interacting with `LkCalendar` (navigating months, selecting single/range dates, disabling dates) and `LkCombobox` (typing to filter, selecting/clearing single and multiple items) in Vitest unit tests and NgDoc demos.

**Acceptance Scenarios**:

1. **Given** an `LkCalendar` in `single` or `range` mode, **When** a user navigates months via previous/next buttons or month/year dropdowns and clicks or presses Enter/Space on an enabled day cell, **Then** the selected date or range updates via two-way `model()` / form control binding and disabled/out-of-bounds dates remain unselectable.
2. **Given** an `LkCombobox` bound to a list of options, **When** the user types in the search input, **Then** the `@angular/cdk/overlay` popup filters matching options in real time, supports keyboard arrow navigation and Enter selection, and displays an empty state when no options match.
3. **Given** an `LkCombobox` in multi-select mode with `showClear` enabled, **When** the user selects multiple items and activates the clear control, **Then** all selected values are cleared and the bound form control reflects the empty state.

---

### User Story 3 - Command Palette & Media Carousel: Command and Carousel (Priority: P3)

Users can trigger a `⌘K` / `Ctrl+K` searchable command palette (`LkCommand` / `LkCommandDialog`) to execute actions or navigate, and browse slides in a responsive, keyboard-accessible `LkCarousel`.

**Why this priority**: `Command` and `Carousel` are high-value composite widgets that build on Stage 3 `LkDialog` and native CSS scroll-snap without blocking core form or data-display workflows.

**Independent Test**: Can be tested independently by opening `LkCommandDialog`, filtering grouped command items via keyboard, and navigating `LkCarousel` slides via prev/next buttons, dot indicators, and arrow keys.

**Acceptance Scenarios**:

1. **Given** an `LkCommandDialog` triggered by `⌘K` / `Ctrl+K` or an open binding, **When** the user types a query, **Then** matching `LkCommandItem` entries across `LkCommandGroup` sections remain visible, keyboard arrows move active highlight, Enter invokes the item's action, and Escape closes the dialog.
2. **Given** an `LkCarousel` in horizontal or vertical orientation, **When** the user clicks `LkCarouselNext` / `LkCarouselPrevious`, presses arrow keys, or drags/scrolls, **Then** the active slide snaps into view and `canScrollPrev` / `canScrollNext` signals update control disabled states accurately.

---

### User Story 4 - Data Visualization Engine & 71 Chart Variants (Priority: P4)

Developers can render interactive, theme-aware charts using `LkChartContainer`, `LkChartTooltip`, `LkChartLegend`, and `ChartConfig` backed by a full-featured charting engine capable of porting all 71 Shadcn chart examples (Area, Bar, Line, Pie/Donut, Radar, Radial, and Tooltip variants) and supporting future data visualizations, documented under a dedicated **Data Visualization** section in NgDoc.

**Why this priority**: Charting is the largest and most complex composite in Stage 5, requiring a dedicated charting library integration, CSS-token theme synchronization (`--chart-1`..`--chart-5` in light and `.dark` modes), and all 71 chart variants.

**Independent Test**: Can be tested independently by rendering `LkChartContainer` with a `ChartConfig` in light and dark themes, verifying dynamic CSS variable injection, tooltip/legend rendering, and verifying all 71 chart variants build and render in NgDoc under **Data Visualization**.

**Acceptance Scenarios**:

1. **Given** an `LkChartContainer` configured with a `ChartConfig` mapping series keys to labels, icons, and theme colors, **When** rendered in light or `.dark` mode, **Then** the chart applies the active theme's `oklch` palette tokens and updates dynamically on theme switch.
2. **Given** a user hovers or focuses data points on any Area, Bar, Line, Pie, Radar, or Radial chart, **When** the pointer or keyboard focus moves across series/categories, **Then** `LkChartTooltip` displays formatted values, series indicators, and labels matching the `ChartConfig`.
3. **Given** the NgDoc documentation site (`projects/docs`), **When** a user browses the navigation sidebar, **Then** **Data Visualization** appears as a separate top-level section listing Chart primitives and all 71 chart examples independently from the standard **Components** section.

---

### Edge Cases

- **Avatar image errors & SSR**: Image fails to load, has an empty `src`, or is already cached; fallback must render without layout shift or hydration mismatch.
- **Calendar boundary dates**: Leap years (Feb 29), month/year boundaries (Dec → Jan), `minDate` / `maxDate` / `disabledDates` predicates, RTL week navigation, and incomplete range selection (start selected, end pending).
- **Combobox empty & large datasets**: Zero matching filter results, duplicate labels, disabled items skipped during keyboard navigation, and overlay repositioning when near viewport edges.
- **Command palette**: Empty search results showing `LkCommandEmpty`, hidden groups when all child items are filtered out, and restoring focus to the trigger element on close.
- **Carousel**: Single-slide or zero-slide carousels (prev/next both disabled), `loop` mode wrapping, and `ResizeObserver` recalculation when container width changes.
- **Chart**: Empty or zero-value datasets, container resize responsiveness, missing `ChartConfig` keys (graceful fallback), and reduced-motion preferences disabling chart entry animations.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The `lk` library MUST export **Avatar** (`LkAvatar`, `LkAvatarImage`, `LkAvatarFallback`, `LkAvatarBadge`, `LkAvatarGroup`, `LkAvatarGroupCount`) supporting `sm`, `default`, and `lg` sizes and automatic image-to-fallback transitions.
- **FR-002**: The `lk` library MUST export **Card** (`LkCard`, `LkCardHeader`, `LkCardTitle`, `LkCardDescription`, `LkCardAction`, `LkCardContent`, `LkCardFooter`) with semantic layout slots matching Shadcn UI v4.
- **FR-003**: The `lk` library MUST export **Table** (`LkTable`, `LkTableHeader`, `LkTableBody`, `LkTableFooter`, `LkTableRow`, `LkTableHead`, `LkTableCell`, `LkTableCaption`) with horizontal overflow container wrapping and selected-row styling.
- **FR-004**: The `lk` library MUST export **Calendar** (`LkCalendar`) using native `<table role="grid">` and `Intl.DateTimeFormat` + Angular signal date math, supporting `single`, `multiple`, and `range` selection modes, multi-month display, month/year dropdowns, disabled/min/max dates, and `ControlValueAccessor` / Signal Forms compatibility.
- **FR-005**: The `lk` library MUST export **Combobox** (`LkCombobox` family) built on `@angular/cdk/overlay` and `@angular/cdk/listbox`, supporting searchable filtering, single and multi-select, option groups, clear trigger, empty state, and `ControlValueAccessor` / Signal Forms compatibility.
- **FR-006**: The `lk` library MUST export **Command** (`LkCommand`, `LkCommandDialog`, `LkCommandInput`, `LkCommandList`, `LkCommandEmpty`, `LkCommandGroup`, `LkCommandItem`, `LkCommandSeparator`, `LkCommandShortcut`) built on Stage 3 `LkDialog` (`<dialog>`) and `@angular/cdk/listbox`, supporting keyboard filtering and shortcut hints.
- **FR-007**: The `lk` library MUST export **Carousel** (`LkCarousel`, `LkCarouselContent`, `LkCarouselItem`, `LkCarouselPrevious`, `LkCarouselNext`) using native CSS scroll-snap and Angular signals, supporting horizontal/vertical orientation, loop option, dot/index state signals, and keyboard navigation.
- **FR-008**: The `lk` library MUST export **Chart** (`LkChartContainer`, `LkChartTooltip`, `LkChartLegend`, `ChartConfig`) powered by a full-featured charting library capable of rendering Area, Bar, Line, Pie/Donut, Radar, Radial, and future data visualizations with reactive theme-token integration (`--chart-1`..`--chart-5`).
- **FR-009**: All **71 Shadcn chart examples** from `.ref/ui` (`charts/` across Area, Bar, Line, Pie, Radar, Radial, and Tooltip categories) MUST be ported and functional.
- **FR-010**: All Stage 5 components MUST adhere to Angular 22 idioms (standalone by default, `OnPush` default, signal `input()`/`output()`/`model()`/`computed()`, `host` bindings, native `@if`/`@for`, `cn()` class merging, zero `ngClass`/`ngStyle`).
- **FR-011**: **Accessibility (A11Y)**: All Stage 5 components MUST meet WCAG 2.2 AA / EN 301 549 compliance (per `.agents/skills/a11y/SKILL.md` and `DESIGN.md`):
  - Full keyboard operability (arrow-key grid navigation in `Calendar`, listbox navigation in `Combobox` and `Command`, prev/next and arrow-key navigation in `Carousel`, focus trapping and `Escape` dismissal in `CommandDialog`).
  - Proper ARIA roles, labels, and live announcements (`role="grid"` / `aria-selected` / `aria-disabled` on Calendar; `role="combobox"` / `aria-expanded` / `aria-activedescendant` or CDK listbox semantics on Combobox/Command; `aria-roledescription="carousel"` / `aria-roledescription="slide"` on Carousel; accessible SVG/canvas titles/descriptions or data-table fallback guidance on Charts).
  - Unbroken `:focus-visible` rings (`--ring`) and WCAG 2.2 AA color contrast (`>= 4.5:1` text, `>= 3:1` UI components & graphical chart elements) across light and `.dark` themes using `DESIGN.md` `oklch` tokens.
  - Respect `prefers-reduced-motion` for Carousel transitions and Chart animations.
- **FR-012**: **Documentation Grouping**: NgDoc documentation in `projects/docs` MUST document the 7 UI components (Avatar, Card, Table, Calendar, Combobox, Command, Carousel) under **Components**, and MUST group Chart primitives and all 71 chart examples under a separate **Data Visualization** section listed independently.
- **FR-013**: All 8 Stage 5 components MUST be exported from `projects/lk/src/public-api.ts` and covered by Vitest unit tests (`ng test lk --watch=false`).

### Key Entities

- **ChartConfig**: Mapping of series identifiers to display labels, optional icon components, and static color or light/dark theme token references.
- **DateRange**: `{ from: Date | null; to: Date | null }` value model for `LkCalendar` range selection.
- **CarouselApi / State**: Reactive signal state exposing `selectedIndex`, `slideCount`, `canScrollPrev`, `canScrollNext`, `scrollPrev()`, `scrollNext()`, and `scrollTo(index)`.
- **ComboboxOption / CommandItem**: Structured item value, display label, optional group, and disabled state for filtering and selection.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All 8 Stage 5 components (`Avatar`, `Card`, `Table`, `Calendar`, `Combobox`, `Command`, `Carousel`, `Chart`) build cleanly via `ng build lk` with zero TypeScript or compilation errors.
- **SC-002**: All unit tests for Stage 5 components pass via `ng test lk --watch=false` with zero skipped or failing specs.
- **SC-003**: All 71 chart variants render without runtime errors in `projects/docs` under the separate **Data Visualization** NgDoc section, and `ng build docs` succeeds cleanly.
- **SC-004**: Static accessibility verification (`buddhi scripts verify-a11y`) and contrast checks on Stage 5 tokens/components pass WCAG 2.2 AA thresholds in both light and `.dark` themes.
- **SC-005**: Keyboard-only users can complete primary tasks in `Calendar` (date/range selection), `Combobox` (filter & select), `Command` (open, filter, invoke, close), and `Carousel` (navigate slides) without pointer input.

## Assumptions

- Existing Stage 0–4 tokens (`projects/lk/src/styles/tokens.css`), utilities (`cn.ts`, `overlay-positions.ts`, `form-control.ts`), and components (`Button`, `Dialog`, `InputGroup`, `Popover`, `Badge`) are available and reused rather than duplicated.
- `COMPONENTS.md` checkboxes/status will be updated upon Stage 5 implementation completion.
- Choosing the specific charting library (e.g., Apache ECharts vs. D3) and evaluating bundle/SSR trade-offs will be finalized in `/spec-plan`.
