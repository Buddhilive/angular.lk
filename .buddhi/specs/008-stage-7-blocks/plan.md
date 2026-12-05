# Implementation Plan: Stage 7 — Blocks & NgDoc Showcase Examples

**Branch**: `008-stage-7-blocks` | **Date**: 2026-12-05 | **Spec**: [spec.md](file:///c:/DevDojo/Buddhi/angular.lk/.buddhi/specs/008-stage-7-blocks/spec.md)

**Input**: Feature specification from `.buddhi/specs/008-stage-7-blocks/spec.md`

## Summary

Port all **27** Shadcn v4 page blocks (`login-01`..`05`, `signup-01`..`05`, `sidebar-01`..`16`, `dashboard-01`) and **243** component showcase examples from `.ref/ui/apps/v4/registry/new-york-v4/` into `projects/docs` (NgDoc + Angular 22). Blocks live as self-contained standalone Angular components under `projects/docs/src/app/docs/blocks/` and are rendered via an `<iframe>`-backed `BlockPreviewComponent` (supporting Desktop/Tablet/Mobile viewport toggles, theme sync, and an "Open Fullscreen" route `/blocks/preview/:name` that bypasses `<ng-doc-root>` chrome). All 243 component examples are mapped into their existing `projects/docs/src/app/docs/components/<component>/` NgDoc pages using idiomatic Angular 22 signals, Signal Forms / Reactive Forms, `RouterLink`, and `lk` primitives.

## Technical Context

**Language/Version**: TypeScript / Angular 22 (standalone & `OnPush` by default, signals, `@if`/`@for`/`@switch`)

**Primary Dependencies**: `lk` workspace library (Stages 0–6 complete, no blocking export gaps), `@ng-doc/core` / `@ng-doc/app` / `@ng-doc/builder` (`vite-application`), `lucide-angular`, `echarts`, Tailwind CSS v4 (`oklch` tokens), `class-variance-authority`, `clsx`, `tailwind-merge`

**Storage**: Static in-memory TypeScript mock data; `localStorage` (`lk-theme-state`) for light/dark theme sync

**Testing**: `ng build lk`, `ng build docs` (`disableTypeChecking: false`), `ng test lk --watch=false` (Vitest + jsdom), parity verification script, `buddhi scripts verify-a11y`, `buddhi scripts contrast`, and browser smoke checks (`ng serve docs`)

**Target Platform**: Web (Desktop, Tablet, Mobile responsive; SSR/prerender-safe)

**Project Type**: Angular multi-project workspace (`projects/docs` NgDoc application consuming `projects/lk`)

**Performance Goals**: Lazy-loaded `/blocks/preview/:name` routes so NgDoc initial bundle stays lean; zero 404s or runtime console errors; `ng build docs` completes cleanly

**Constraints**: Zero `ngClass`/`ngStyle`; no explicit `standalone: true` or `OnPush`; zero new npm dependencies (e.g., `dashboard-01` data table built with `LkTable` + `LkPagination` + signals rather than `@tanstack/react-table`); WCAG 2.2 AA compliance

**Scale/Scope**: 27 blocks (`login-01`..`05`, `signup-01`..`05`, `sidebar-01`..`16`, `dashboard-01`), 1 `BlockPreviewComponent` + chrome-less preview shell, and 243 NgDoc component examples across ~55 component pages

## AGENTS.md & DESIGN.md Compliance Check

*GATE: Passed before Phase 0/1 design.*

- [x] **Project build & test commands adhered to**: `ng build lk`, `ng build docs`, `ng test lk --watch=false`
- [x] **Architectural constraints respected**: Native HTML elements first, Angular 22 idioms (`signal()`, `input()`, `output()`, `model()`, `computed()`, `inject()`, `host`, `@if`/`@for`), zero `ngClass`/`ngStyle`, Tailwind v4 `oklch` CSS variables
- [x] **No unapproved external dependencies introduced**: Reuses existing `lk`, `lucide-angular`, `echarts`, and `@ng-doc/*` packages
- [x] **DESIGN.md compliance**: All surfaces use semantic tokens from `projects/lk/src/styles/tokens.css` (`bg-background`, `text-foreground`, `border-border`), hairline `1px` borders, unified `--radius` scale, `Inter`/`JetBrains Mono` typography, and unbroken `:focus-visible` `--ring` outlines

## Architectural Evaluation (Three Lenses)

- **Fewest-Slices**:
  1. **Slice 1 (P1 MVP)**: Chrome-less `/blocks/preview/:name` route toggle in `app.ts`/`app.html` + `BlockPreviewComponent` (`<iframe>` + viewport/theme/fullscreen controls) + **Blocks** NgDoc category + 10 auth blocks (`login-01`..`05`, `signup-01`..`05`).
  2. **Slice 2 (P2)**: 16 sidebar blocks (`sidebar-01`..`16`) + `dashboard-01` (with `LkChartContainer`, `LkTable`, `LkTabs`, `LkCard`).
  3. **Slice 3 (P3)**: 243 component examples ported in component-group batches into `projects/docs/src/app/docs/components/<component>/`.
- **Risk-First**:
  - *Viewport/CSS Containment Risk*: `LkSidebar` uses `fixed inset-y-0 h-svh`, `md:` breakpoints, and `LkMobileService` (`window.innerWidth < 768`). Rendering inline previews via `<iframe>` pointing to `/blocks/preview/<name>` eliminates `fixed`/`min-h-svh` leakage into NgDoc and makes Desktop/Tablet/Mobile viewport toggles trigger real media queries and mobile `<dialog>` sheets.
  - *404 / SSR Risk*: Bundle placeholder avatars/SVGs in `projects/docs/public/` and guard browser APIs with `isPlatformBrowser(PLATFORM_ID)` / `afterNextRender`.
  - *Scale / Collision Risk (243 examples)*: Enforce deterministic naming (`app-<example-name>` selector, `<ExampleName>Component` class) and validate with a parity/lint check.
- **Seam-Quality**:
  - `projects/lk` remains untouched and lean; all Stage 7 blocks live under `projects/docs/src/app/docs/blocks/<block-name>/` with clean folder boundaries ready for Stage 8's registry indexer.
  - Preview chrome bypass in `projects/docs/src/app/app.ts` uses route data (`data: { fullscreen: true }`) rather than brittle URL string matching.

## Accessibility Strategy (Standard AA — WCAG 2.2 AA / EN 301 549)

- **Auth & Forms (`login-01`..`05`, `signup-01`..`05`, form examples)**:
  - Explicit `<label for>` associations, `aria-describedby` hints, `aria-invalid` + `aria-errormessage` with `role="alert"` (never combining `role="alert"` and `aria-live`).
  - Allow paste on all password/OTP fields; set `autocomplete` (`username`, `current-password`, `new-password`, `one-time-code`); avoid fixed `height` + `overflow: hidden` on text containers.
- **Navigation & Sidebars (`sidebar-01`..`16`)**:
  - Semantic `<nav aria-label="...">`, `<main>`, `<aside>` landmarks (unique `aria-label` when multiple `<nav>`s exist), real `<ul>`/`<ol>` lists with `aria-current="page"`, single `<h1>` per page, and unbroken `:focus-visible` rings.
- **Tables & Charts (`dashboard-01`, table/chart examples)**:
  - Native `<table>` with `<caption>` and `<th scope="col|row">`.
  - `LkChartContainer` paired with a synchronized `<details><summary>View data as a table</summary><table>...</table></details>` accessible data table and a separate `role="status"` `aria-live="polite"` announcement region for filter/range changes; non-color series cues and `>= 3:1` adjacent series contrast.
- **Verification & Governance**:
  - Contrast verified via `buddhi scripts contrast` / `check_contrast` (`>= 4.5:1` text, `>= 3:1` UI/large text) in light and dark modes.
  - Static gate `buddhi scripts verify-a11y` executed via `terminal-runner` before completion, followed by unprimed subagent `fresh-context` verification (`REPORT.md`, `A11Y-DECISIONS.md` if new patterns are established).

## Project Structure

### Documentation (this feature)

```text
.buddhi/specs/008-stage-7-blocks/
├── spec.md              # Feature specification (/specify)
├── plan.md              # This file (/spec-plan)
└── tasks.md             # Task breakdown (/spec-tasks — next)
```

### Source Code (`projects/docs`)

```text
projects/docs/
├── public/
│   └── avatars/ / placeholders/       # Local bundled placeholder images & SVGs (zero 404s)
└── src/app/
    ├── app.ts / app.html              # Bypass <ng-doc-root> when route data.fullscreen === true
    ├── app.routes.ts                  # Lazy-loaded /blocks/preview/<name> routes (data: { fullscreen: true })
    └── docs/
        ├── blocks/
        │   ├── ng-doc.category.ts     # "Blocks" NgDoc category
        │   ├── shared/
        │   │   └── block-preview.component.ts  # Reusable iframe preview + viewport/theme/fullscreen toolbar
        │   ├── login-01/ .. login-05/ # 5 login blocks (component + ng-doc.page.ts + index.md)
        │   ├── signup-01/ .. signup-05/ # 5 signup blocks
        │   ├── sidebar-01/ .. sidebar-16/ # 16 sidebar blocks (+ local data/sub-components)
        │   └── dashboard-01/          # Full dashboard block (+ chart/table/cards/data)
        └── components/
            └── <component>/           # Existing 55 component folders updated with 243 ported examples
                ├── ng-doc.page.ts     # Preserve primary demo + register variant demos
                ├── index.md           # Organized {{ NgDocActions.demo("...") }} sections
                └── <example>.component.ts
```

**Structure Decision**: Keeping all 27 blocks under `projects/docs/src/app/docs/blocks/` with lazy-loaded `/blocks/preview/<name>` routes isolates NgDoc from block viewport styles while keeping `projects/lk` strictly focused on core UI primitives and preparing a clean source layout for Stage 8's registry builder.

## Complexity Tracking

No `AGENTS.md` or `DESIGN.md` violations. Zero new external dependencies required.
