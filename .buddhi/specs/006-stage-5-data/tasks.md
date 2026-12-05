---
description: "Task breakdown for Stage 5 — Data Display & Composite (8 Components + Charts)"
---

# Tasks: Stage 5 — Data Display & Composite (8 Components + Charts)

**Input**: Design documents from `.buddhi/specs/006-stage-5-data/`
**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md)

**Format**: `[ID] [P?] [Story] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: User story identifier (`US1`–`US4`)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Install Apache ECharts and scaffold Stage 5 library & NgDoc directories.

- [x] T001 Install `echarts` via `pnpm add echarts` (outside sandbox on Windows) and verify `package.json` / `pnpm-lock.yaml`
- [x] T002 [P] Create component directories under `projects/lk/src/lib/components/` (`avatar/`, `card/`, `table/`, `calendar/`, `combobox/`, `command/`, `carousel/`, `chart/`)
- [x] T003 [P] Create separate top-level NgDoc category `projects/docs/src/app/docs/data-visualization/ng-doc.category.ts` (`title: 'Data Visualization'`, `order: 4`, `expandable: true`)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Verify WCAG 2.2 AA chart token contrast and record A11Y architectural decisions before implementing user stories.

- [x] T004 Audit `--chart-1`..`--chart-5` and surface tokens in `projects/lk/src/styles/tokens.css` in light and `.dark` modes using `buddhi scripts contrast` / `check_contrast`, adding high-contrast border/token support where needed for `>= 3.0:1` graphical contrast
- [x] T005 [P] Update `A11Y-DECISIONS.md` with documented Stage 5 decisions for `LkCalendar` (`<table role="grid">` over `<input type="date">`) and `LkChartContainer` (ECharts + `AriaComponent` decals + accessible data table)

**Checkpoint**: Foundation ready — user story slices can now proceed.

---

## Phase 3: User Story 1 — Core Data Display Primitives: Avatar, Card, and Table (Priority: P1 🎯 MVP)

**Goal**: Deliver `LkAvatar`, `LkCard`, and `LkTable` primitives with Vitest coverage and NgDoc documentation.

**Independent Test**: Render `LkAvatar`, `LkCard`, and `LkTable` in Vitest specs (`ng test lk --watch=false`) and NgDoc demos.

### Tests for User Story 1

- [x] T006 [P] [US1] Write Vitest spec `projects/lk/src/lib/components/avatar/avatar.spec.ts` (image load/error fallback, empty/cached error, `sm`/`default`/`lg` sizes, `LkAvatarBadge`, `LkAvatarGroup`, `alt` ARIA)
- [x] T007 [P] [US1] Write Vitest spec `projects/lk/src/lib/components/card/card.spec.ts` (slot composition, `LkCardAction` header grid placement, `size` variant)
- [x] T008 [P] [US1] Write Vitest spec `projects/lk/src/lib/components/table/table.spec.ts` (`[data-slot="table-container"]` overflow wrapper, semantic `<thead>`/`<tbody>`/`<tfoot>`/`<caption>`, `data-state="selected"`)

### Implementation for User Story 1

- [x] T009 [P] [US1] Implement `LkAvatar`, `LkAvatarImage`, `LkAvatarFallback`, `LkAvatarBadge`, `LkAvatarGroup`, `LkAvatarGroupCount` in `projects/lk/src/lib/components/avatar/avatar.ts` and `index.ts`
- [x] T010 [P] [US1] Implement `LkCard`, `LkCardHeader`, `LkCardTitle`, `LkCardDescription`, `LkCardAction`, `LkCardContent`, `LkCardFooter` in `projects/lk/src/lib/components/card/card.ts` and `index.ts`
- [x] T011 [P] [US1] Implement `LkTable`, `LkTableHeader`, `LkTableBody`, `LkTableFooter`, `LkTableRow`, `LkTableHead`, `LkTableCell`, `LkTableCaption` in `projects/lk/src/lib/components/table/table.ts` and `index.ts`
- [x] T012 [US1] Export `avatar`, `card`, and `table` from `projects/lk/src/public-api.ts` (depends on T009, T010, T011)
- [x] T013 [P] [US1] Add NgDoc pages and demos under `projects/docs/src/app/docs/components/avatar/`, `card/`, and `table/`
- [x] T014 [US1] Checkpoint: Run `ng build lk`, `ng test lk --watch=false`, and `buddhi scripts verify-a11y projects/lk --src src`

---

## Phase 4: User Story 2 — Date Selection & Filterable Selection: Calendar and Combobox (Priority: P2)

**Goal**: Deliver `LkCalendar` (signal date math + `<table role="grid">`) and `LkCombobox` (CDK overlay + listbox) with full CVA / Signal Forms integration.

**Independent Test**: Verify `LkCalendar` date/range selection + keyboard grid nav and `LkCombobox` filtering/multi-select/clear in Vitest specs and NgDoc demos.

### Tests for User Story 2

- [x] T015 [P] [US2] Write Vitest spec `projects/lk/src/lib/components/calendar/calendar.spec.ts` (`single`/`multiple`/`range` modes, leap-year & month rollover, `minDate`/`maxDate`/`disabledDates`, roving tabindex keyboard nav, CVA `FormControl` + Signal Forms `[formField]`)
- [x] T016 [P] [US2] Write Vitest spec `projects/lk/src/lib/components/combobox/combobox.spec.ts` (CDK overlay open/close, real-time filtering, `LkComboboxEmpty`, single & multi-select, `showClear`, keyboard nav skipping disabled items, focus restoration, CVA + Signal Forms)

### Implementation for User Story 2

- [x] T017 [P] [US2] Implement pure signal date math utilities (`DateRange`, month grid builder, `Intl.DateTimeFormat` formatters, boundary clamping) in `projects/lk/src/lib/components/calendar/calendar-math.ts`
- [x] T018 [US2] Implement `LkCalendar` (`<table role="grid">`, roving tabindex, month/year dropdowns, `aria-live` month status, CVA + Signal Forms) in `projects/lk/src/lib/components/calendar/calendar.ts` and `index.ts` (depends on T017)
- [x] T019 [P] [US2] Implement `LkCombobox` family (`LkCombobox`, `LkComboboxInput`, `LkComboboxTrigger`, `LkComboboxContent`, `LkComboboxList`, `LkComboboxItem`, `LkComboboxGroup`, `LkComboboxEmpty`, `LkComboboxChip`, `LkComboboxClear`) in `projects/lk/src/lib/components/combobox/combobox.ts` and `index.ts`
- [x] T020 [US2] Export `calendar` and `combobox` from `projects/lk/src/public-api.ts` (depends on T018, T019)
- [x] T021 [P] [US2] Add NgDoc pages and demos under `projects/docs/src/app/docs/components/calendar/` and `combobox/`
- [x] T022 [US2] Checkpoint: Run `ng build lk`, `ng test lk --watch=false`, and `buddhi scripts verify-a11y projects/lk --src src`

---

## Phase 5: User Story 3 — Command Palette & Media Carousel: Command and Carousel (Priority: P3)

**Goal**: Deliver `LkCommand` / `LkCommandDialog` (`⌘K` / `Ctrl+K`) and `LkCarousel` (native CSS scroll-snap + signals).

**Independent Test**: Verify `LkCommandDialog` filtering/keyboard/Escape focus restoration and `LkCarousel` slide navigation/`[inert]`/arrow keys in Vitest specs and NgDoc demos.

### Tests for User Story 3

- [x] T023 [P] [US3] Write Vitest spec `projects/lk/src/lib/components/command/command.spec.ts` (`LkCommandInput` filtering, group auto-hiding, `LkCommandEmpty`, `LkCommandDialog` `⌘K`/`Ctrl+K`, keyboard selection, Escape focus restoration)
- [x] T024 [P] [US3] Write Vitest spec `projects/lk/src/lib/components/carousel/carousel.spec.ts` (mocked scroll-snap metrics, `scrollPrev`/`scrollNext`/`scrollTo`, `loop`, 0/1 slide disabled state, `ResizeObserver` recalculation, `[inert]` on off-screen slides, arrow keys)

### Implementation for User Story 3

- [x] T025 [P] [US3] Implement `LkCommand`, `LkCommandDialog`, `LkCommandInput`, `LkCommandList`, `LkCommandEmpty`, `LkCommandGroup`, `LkCommandItem`, `LkCommandSeparator`, `LkCommandShortcut` in `projects/lk/src/lib/components/command/command.ts` and `index.ts`
- [x] T026 [P] [US3] Implement `LkCarousel`, `LkCarouselContent`, `LkCarouselItem`, `LkCarouselPrevious`, `LkCarouselNext`, `LkCarouselDots` in `projects/lk/src/lib/components/carousel/carousel.ts` and `index.ts`
- [x] T027 [US3] Export `command` and `carousel` from `projects/lk/src/public-api.ts` (depends on T025, T026)
- [x] T028 [P] [US3] Add NgDoc pages and demos under `projects/docs/src/app/docs/components/command/` and `carousel/`
- [x] T029 [US3] Checkpoint: Run `ng build lk`, `ng test lk --watch=false`, and `buddhi scripts verify-a11y projects/lk --src src`

---

## Phase 6: User Story 4 — Data Visualization Engine & 71 Chart Variants (Priority: P4)

**Goal**: Deliver tree-shakable Apache ECharts `LkChartContainer`, `LkChartTooltip`, `LkChartLegend`, and `ChartConfig` theming, and port all 71 chart examples under the separate **Data Visualization** NgDoc section.

**Independent Test**: Verify `chart.spec.ts` in Vitest (`SVG` renderer + jsdom stubs) and compile all 71 Data Visualization pages via `ng build docs`.

### Tests for User Story 4

- [x] T030 [P] [US4] Write Vitest spec `projects/lk/src/lib/components/chart/chart.spec.ts` (SVG renderer + `ResizeObserver`/`getBoundingClientRect`/`matchMedia` stubs, `--color-<key>` CSS variable injection, `.dark` theme reactivity, `init`/`setOption`/`dispose` lifecycle, XSS-safe DOM tooltip output, `LkChartLegend`)

### Core Chart Engine

- [x] T031 [P] [US4] Create tree-shakable ECharts module registration (`echarts/core`, `SVGRenderer`, `CanvasRenderer`, `LineChart`, `BarChart`, `PieChart`, `RadarChart`, `GaugeChart`, `GridComponent`, `PolarComponent`, `TooltipComponent`, `LegendComponent`, `AriaComponent`, `DatasetComponent`) in `projects/lk/src/lib/components/chart/chart-echarts.ts`
- [x] T032 [P] [US4] Create reactive CSS-variable & `oklch` color resolution helper synced with `ThemeService` in `projects/lk/src/lib/components/chart/chart-theme.ts`
- [x] T033 [US4] Implement `LkChartContainer`, `LkChartTooltip` (XSS-safe DOM formatter), `LkChartLegend`, `ChartConfig`, and `LK_CHART_CONTEXT` in `projects/lk/src/lib/components/chart/chart.ts` and `index.ts` (depends on T031, T032)
- [x] T034 [US4] Export `chart` from `projects/lk/src/public-api.ts` (depends on T033)

### NgDoc Data Visualization Section & 71 Chart Variants

- [x] T035 [P] [US4] Create Chart primitives & `ChartConfig` documentation page in `projects/docs/src/app/docs/data-visualization/chart/`
- [x] T036 [P] [US4] Port all 10 Area chart variants (`chart-area-*` from `.ref/ui/apps/v4/registry/new-york-v4/charts/`) into `projects/docs/src/app/docs/data-visualization/area-charts/`
- [x] T037 [P] [US4] Port all 10 Bar chart variants (`chart-bar-*`) into `projects/docs/src/app/docs/data-visualization/bar-charts/`
- [x] T038 [P] [US4] Port all 10 Line chart variants (`chart-line-*`) into `projects/docs/src/app/docs/data-visualization/line-charts/`
- [x] T039 [P] [US4] Port all 11 Pie/Donut chart variants (`chart-pie-*`) into `projects/docs/src/app/docs/data-visualization/pie-charts/`
- [x] T040 [P] [US4] Port all 13 Radar chart variants (`chart-radar-*`) into `projects/docs/src/app/docs/data-visualization/radar-charts/`
- [x] T041 [P] [US4] Port all 6 Radial chart variants (`chart-radial-*`) into `projects/docs/src/app/docs/data-visualization/radial-charts/`
- [x] T042 [P] [US4] Port all 10 Tooltip chart variants (`chart-tooltip-*`) into `projects/docs/src/app/docs/data-visualization/tooltip-charts/`
- [x] T043 [US4] Checkpoint: Run `ng build lk`, `ng test lk --watch=false`, and `ng build docs`

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Finalize roadmap status, accessibility governance, and full workspace verification.

- [x] T044 [P] Update `.buddhi/COMPONENTS.md` Stage 5 component status and notes
- [x] T045 Run `buddhi scripts verify-a11y projects/lk --src src` and `projects/docs --src src`, verify contrast with `buddhi scripts contrast`, update `REPORT.md`, and run an unprimed subagent `fresh-context` A11Y verification pass
- [x] T046 Run final `ng build lk`, `ng test lk --watch=false`, and `ng build docs` verification after all edits

---

## Dependencies & Execution Order

- **Phase 1 (Setup)** → **Phase 2 (Foundational)** → **Phases 3–6 (US1 → US2 → US3 → US4)** → **Phase 7 (Polish)**
- Within each User Story: tests (`T006`–`T008`, `T015`–`T016`, `T023`–`T024`, `T030`) should be written first, followed by parallel `[P]` component implementations, `public-api.ts` export, NgDoc pages, and the story verification checkpoint.
- **Parallel Opportunities**:
  - Within US1: `Avatar`, `Card`, and `Table` specs, implementations, and NgDoc pages are fully independent (`[P]`).
  - Within US2: `calendar-math.ts` + `LkCalendar` and `LkCombobox` can be built in parallel.
  - Within US3: `LkCommand` and `LkCarousel` are independent (`[P]`).
  - Within US4: `chart-echarts.ts` + `chart-theme.ts` run in parallel; all 7 chart family NgDoc pages (`T036`–`T042`) can be ported in parallel once `LkChartContainer` (`T033`) is ready.
