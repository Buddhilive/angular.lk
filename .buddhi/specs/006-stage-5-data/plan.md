# Implementation Plan: Stage 5 — Data Display & Composite (8 Components + Charts)

**Branch**: `006-stage-5-data` | **Date**: 2026-12-05 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `.buddhi/specs/006-stage-5-data/spec.md`

## Summary

Implement all 8 Stage 5 Data Display & Composite components (`Avatar`, `Card`, `Table`, `Calendar`, `Combobox`, `Command`, `Carousel`, and `Chart`) in `projects/lk` following Angular 22 signal idioms and native-first / `@angular/cdk` fallback principles. Integrate **Apache ECharts (`echarts`, tree-shakable modular API)** for `LkChartContainer`, `LkChartTooltip`, and `LkChartLegend` with reactive CSS-token theming (`ThemeService`) and port all **71 Shadcn chart variants** (Chart primitives + 70 `chart-*.tsx` examples across Area, Bar, Line, Pie, Radar, Radial, and Tooltip). Document the 7 UI components under `Components` and group Chart + all 71 visualizations under a separate top-level **Data Visualization** section in `projects/docs` (NgDoc).

## Technical Context

- **Language/Version**: TypeScript `~6.0.2`, Angular `^22.3.0` (standalone & `OnPush` defaults)
- **Primary Dependencies**:
  - Existing: `@angular/cdk` `^22.3.2` (`overlay`, `listbox`, `a11y`), `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-angular`, `@ng-doc/*` `22.2.1`
  - New (user-approved): `echarts` (tree-shakable `echarts/core` modular imports)
- **Storage**: N/A (client/SSR UI library)
- **Testing**: Vitest `^5.0.0` + `jsdom` `^31.0.0` via `ng test lk --watch=false`
- **Target Platform**: Modern browsers (ES2022+) + Angular SSR hydration
- **Project Type**: Angular multi-project workspace (`projects/lk` library + `projects/docs` NgDoc site)
- **Performance Goals**: Tree-shakable `echarts/core` registration (only used chart/component modules); CSS scroll-snap `Carousel` with zero JS animation frame loops; `ResizeObserver` debounced/scoped per container.
- **Constraints**:
  - Zero `ngClass` / `ngStyle`; `cn()` class merging on host bindings.
  - SSR-safe (`isPlatformBrowser` / `afterNextRender` guards around ECharts, `ResizeObserver`, `getComputedStyle`).
  - WCAG 2.2 AA / EN 301 549 compliance (`DESIGN.md` `oklch` tokens).
- **Scale/Scope**: 8 library components + 71 NgDoc chart examples + 7 NgDoc component pages + Vitest specs for all 8 components.

## AGENTS.md & DESIGN.md Compliance Check

- [x] **Build & Test Commands**: `pnpm install` (with `BypassSandbox: true` on Windows), `ng build lk`, `ng build docs`, `ng test lk --watch=false`
- [x] **Native HTML First / CDK Fallback**:
  - `Avatar`, `Card`, `Table` → Native `<img>`, `<section>`/`<div>`, `<table>`
  - `Calendar` → Native `<table role="grid">` + `Intl.DateTimeFormat` + signal date math
  - `Carousel` → Native CSS `scroll-snap` + `ResizeObserver` signals
  - `Combobox` → `@angular/cdk/overlay` + `@angular/cdk/listbox`
  - `Command` → Stage 3 `LkDialog` (`<dialog>`) + `@angular/cdk/listbox`
- [x] **Approved External Dependencies**: `echarts` explicitly approved by user for Stage 5 charting and future visualizations.
- [x] **DESIGN.md Compliance**: Uses semantic `oklch` tokens (`projects/lk/src/styles/tokens.css`), `:focus-visible` `--ring`, hairline borders, and WCAG 2.2 AA contrast verification.

## Multi-Angle Architectural Evaluation

1. **Fewest-Slices**:
   - Ship in 4 vertical slices matching `spec.md` priorities:
     - **P1**: `Avatar`, `Card`, `Table` + NgDoc pages + specs (immediate MVP).
     - **P2**: `Calendar` (`calendar-math.ts` + CVA/Signal Forms) & `Combobox` (CDK overlay/listbox + CVA/Signal Forms) + NgDoc + specs.
     - **P3**: `Command` (`LkDialog` + CDK listbox + `⌘K`/`Ctrl+K`) & `Carousel` (CSS scroll-snap + signals) + NgDoc + specs.
     - **P4**: `Chart` core (`chart-echarts.ts`, `chart-theme.ts`, `LkChartContainer`, `LkChartTooltip`, `LkChartLegend`) + separate **Data Visualization** NgDoc section + 70 chart examples across 7 categories.
2. **Risk-First**:
   - *ECharts SSR & jsdom*: Guard `echarts.init` with `isPlatformBrowser` + `afterNextRender()`; support `renderer: input<'svg' | 'canvas'>('svg')` so SSR/jsdom/ARIA work cleanly without native canvas bindings.
   - *CSS `oklch()` in ECharts*: ECharts cannot always parse `var(--chart-1)` or `oklch(...)` in canvas/SVG attributes; resolve computed CSS variables to `rgb(...)` via `chart-theme.ts` inside an `effect()` watching `ThemeService.resolvedMode()` and `ThemeService.theme()`.
   - *Contrast in Neutral `--chart-1`..`--chart-5`*: Static contrast check showed neutral `--chart-1` in light (`1.48:1` vs `#ffffff`) and `--chart-3`..`--chart-5` in dark (`1.18:1`–`2.29:1` vs `#171717`) fall below `3.0:1`. Mitigate by pairing adjacent series with `1px var(--background)` borders, ECharts `AriaComponent` decals/patterns, and verifying theme-aware chart tokens with `buddhi scripts contrast` / `check_contrast`.
   - *Tooltip XSS*: Never concatenate unescaped user data into HTML tooltip strings; build DOM nodes (`document.createElement` + `textContent`) or escape all dynamic strings in `LkChartTooltip` formatters.
3. **Seam-Quality**:
   - Pure date math isolated in `calendar-math.ts` (zero DOM coupling).
   - ECharts module registration isolated in `chart-echarts.ts` and CSS-token resolution isolated in `chart-theme.ts`, keeping `LkChartContainer` declarative and swappable.
   - Reuse existing `utils/form-control.ts` (`provideValueAccessor`, `createCvaAdapter`), `utils/overlay-positions.ts` (`buildConnectedPositions`), `utils/field-context.ts` (`LK_FIELD_CONTEXT`), and `services/theme.service.ts`.

## Accessibility Strategy (WCAG 2.2 AA)

- **Avatar**: Require explicit `alt` input on `LkAvatarImage` (`alt=""` only when adjacent text or `LkAvatarFallback` already provides the accessible name).
- **Table**: Native `<table>`, `<caption>`, `<th scope="col|row">`, horizontal scroll container `[data-slot="table-container"]`.
- **Calendar**: `<table role="grid">` with `aria-labelledby` month heading, `aria-live="polite"` month/year announcement, roving `tabindex` (`0` / `-1`) with Arrow/Home/End/PageUp/PageDown navigation, `Intl.DateTimeFormat` full date `aria-label`, `aria-current="date"`, `aria-selected`, and `aria-disabled="true"` (kept focusable). Range endpoints marked with border/ring + `aria-label` state.
- **Combobox & Command**: `role="combobox"` + `aria-expanded` + `aria-controls` + `aria-activedescendant` keeping focus in input; `role="listbox"` / `role="option"`; `aria-live="polite"` result count announcement; `LkCommandDialog` inherits `LkDialog` `<dialog>` focus trap and trigger focus restoration.
- **Carousel**: `role="region"` + `aria-roledescription="carousel"`, slides `role="group"` + `aria-roledescription="slide"` + `aria-label="X of Y"`. Off-screen slides receive `[inert]` so nested interactive elements are unreachable via Tab. Active dot uses `aria-current="true"`. Smooth scrolling disabled under `prefers-reduced-motion`.
- **Chart**: Single `tabindex="0"` tab stop on `LkChartContainer` with keyboard point navigation (`showTip` dispatch) + `sr-only` `role="status"` `aria-live="polite"` point announcer + optional `sr-only` / `<details>` accessible data table slot. `AriaComponent` decals enabled for non-color differentiation; animations disabled under `prefers-reduced-motion`.
- **Governance & Gates**:
  - Update `A11Y-DECISIONS.md` for `Calendar` (`<table role="grid">` over `<input type="date">`) and `Chart` (ECharts + accessible table/ARIA decals).
  - Run `buddhi scripts verify-a11y projects/lk --src src` and `projects/docs --src src`, plus `buddhi scripts contrast` / `check_contrast` on resolved chart/UI tokens before completion.

## Project Structure

### Source Code (repository root)

```text
projects/lk/src/
├── public-api.ts                          # Re-export all 8 Stage 5 components
└── lib/components/
    ├── avatar/                            # avatar.ts, avatar.spec.ts, index.ts
    ├── card/                              # card.ts, card.spec.ts, index.ts
    ├── table/                             # table.ts, table.spec.ts, index.ts
    ├── calendar/                          # calendar.ts, calendar-math.ts, calendar.spec.ts, index.ts
    ├── combobox/                          # combobox.ts, combobox.spec.ts, index.ts
    ├── command/                           # command.ts, command.spec.ts, index.ts
    ├── carousel/                          # carousel.ts, carousel.spec.ts, index.ts
    └── chart/                             # chart.ts, chart-echarts.ts, chart-theme.ts, chart.spec.ts, index.ts

projects/docs/src/app/docs/
├── components/                            # Existing ComponentsCategory (order: 3)
│   ├── avatar/                            # ng-doc.page.ts, index.md, demo
│   ├── card/                              # ng-doc.page.ts, index.md, demo
│   ├── table/                             # ng-doc.page.ts, index.md, demo
│   ├── calendar/                          # ng-doc.page.ts, index.md, demo
│   ├── combobox/                          # ng-doc.page.ts, index.md, demo
│   ├── command/                           # ng-doc.page.ts, index.md, demo
│   └── carousel/                          # ng-doc.page.ts, index.md, demo
└── data-visualization/                    # Separate top-level NgDoc category (order: 4)
    ├── ng-doc.category.ts                 # title: 'Data Visualization', order: 4
    ├── chart/                             # Chart primitives & ChartConfig guide
    ├── area-charts/                       # 10 Area chart variants (chart-area-*)
    ├── bar-charts/                        # 10 Bar chart variants (chart-bar-*)
    ├── line-charts/                       # 10 Line chart variants (chart-line-*)
    ├── pie-charts/                        # 11 Pie/Donut chart variants (chart-pie-*)
    ├── radar-charts/                      # 13 Radar chart variants (chart-radar-*)
    ├── radial-charts/                     # 6 Radial chart variants (chart-radial-*)
    └── tooltip-charts/                    # 10 Tooltip chart variants (chart-tooltip-*)
```

**Structure Decision**: Mirror existing `projects/lk/src/lib/components/<name>/` layout for all 8 library components, place the 7 UI component docs in `projects/docs/src/app/docs/components/`, and create a dedicated `projects/docs/src/app/docs/data-visualization/` category for Chart primitives and all 70 `chart-*.tsx` examples grouped by visualization family.

## Testing & Verification Strategy

- **Unit Tests (`ng test lk --watch=false`, Vitest + jsdom)**:
  - `avatar.spec.ts`: image load/error fallback transitions, empty/cached error, sizes, group/badge slots.
  - `card.spec.ts`: slot composition, `LkCardAction` header grid placement.
  - `table.spec.ts`: overflow container, semantic table elements, `data-state="selected"` row styling.
  - `calendar.spec.ts`: `single`/`multiple`/`range` selection, leap-year/month-rollover/min/max/disabled predicates, roving tabindex arrow/PageUp/PageDown/Enter/Space, side-by-side `FormControl` + Signal Forms `[formField]`.
  - `combobox.spec.ts`: CDK overlay open/close, real-time filtering, empty state, single & multi-select, `showClear`, keyboard nav skipping disabled items, focus restoration, CVA + Signal Forms.
  - `command.spec.ts`: `LkDialog` stubbed `showModal`/`close`, `⌘K`/`Ctrl+K` shortcut, group auto-hiding, `LkCommandEmpty`, keyboard selection & Escape focus restoration.
  - `carousel.spec.ts`: mocked `scrollTo`/`scrollWidth`/`clientWidth`, `scrollPrev`/`scrollNext`/`scrollTo`, `loop`, `0`/`1` slide disabled state, `ResizeObserver` recalculation, `[inert]` on off-screen slides, arrow keys.
  - `chart.spec.ts`: `SVG` renderer in jsdom + scoped `ResizeObserver` & `getBoundingClientRect` stubs + `matchMedia` reduced-motion stub; asserts `--color-<key>` CSS variable injection, `.dark` theme reactivity, `init`/`setOption`/`dispose` lifecycle, XSS-safe tooltip DOM output, and `LkChartLegend` rendering.
- **Verification Gates**:
  1. `ng build lk` (exit 0)
  2. `ng test lk --watch=false` (100% pass, 0 skipped)
  3. `ng build docs` (exit 0, verifying all 71 chart demos + 7 component docs)
  4. `buddhi scripts verify-a11y` + `check_contrast`

## Complexity Tracking

| Decision | Why Needed | Simpler Alternative Rejected Because |
|----------|------------|-------------------------------------|
| Add `echarts` dependency | Required to support all 71 Shadcn chart variants (including Polar/Radial, Radar, stacked/negative, custom tooltips) and future visualizations | Hand-rolled SVG/D3 geometry for 7 chart families + interactive tooltips/decals would require high maintenance and duplicate charting primitives |
| Custom `<table role="grid">` for `LkCalendar` | Required for range selection, multi-month grids, custom disabled predicates, and Shadcn styling | Native `<input type="date">` lacks range selection, multi-month layout, and custom styling |
| ECharts + accessible table/ARIA decals for `LkChartContainer` | Canvas/SVG charts alone lack full AT data navigation and non-color differentiation | Static `<img>` charts are non-interactive and lack dynamic theme/tooltip support |
