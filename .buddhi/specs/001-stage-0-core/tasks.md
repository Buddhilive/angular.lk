---
description: "Task list for Stage 0 — Core Utilities, Tokens & Theme System"
---

# Tasks: Stage 0 — Core Utilities, Tokens & Theme System

**Input**: Design documents from `.buddhi/specs/001-stage-0-core/`
**Prerequisites**: [spec.md](file:///c:/DevDojo/Buddhi/angular.lk/.buddhi/specs/001-stage-0-core/spec.md), [plan.md](file:///c:/DevDojo/Buddhi/angular.lk/.buddhi/specs/001-stage-0-core/plan.md)

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (`[US1]`–`[US5]`)
- All file paths are relative to repository root `c:\DevDojo\Buddhi\angular.lk`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Ensure package export surface and directory structure are ready for Stage 0 modules and stylesheets.

- [x] T001 Create Stage 0 library directories under `projects/lk/src/lib/` (`utils/`, `services/`, `tokens/`, `components/icon/`) and verify `projects/lk/src/styles/` exists
- [x] T002 Update `projects/lk/package.json` to expose `./styles/*` exports (`./styles/tokens.css`, `./styles/themes.css`, `./styles/presets.css`, `./styles/index.css`) and verify `ng build lk` baseline succeeds

**Checkpoint**: Workspace and package export structure ready.

---

## Phase 2: User Story 1 — Class Merging & Variant Utilities (Priority: P1) 🎯 MVP

**Goal**: Provide `cn()` (`clsx` + `tailwind-merge`) and `cva` / `VariantProps` utilities exported from `lk`.

**Independent Test**: Run `ng test lk --watch=false` for `cn.spec.ts` and verify `ng build lk` exports `cn`, `cva`, and `VariantProps`.

### Tests for User Story 1

- [x] T003 [P] [US1] Write unit tests for `cn()` (conditional objects, arrays, falsy values, Tailwind utility conflict resolution, empty output) and `cva` + `cn()` override composition in `projects/lk/src/lib/utils/cn.spec.ts`

### Implementation for User Story 1

- [x] T004 [US1] Implement `cn(...inputs: ClassValue[])` and re-export `cva` / `VariantProps` in `projects/lk/src/lib/utils/cn.ts`
- [x] T005 [US1] Export `cn`, `cva`, and `VariantProps` from `projects/lk/src/public-api.ts`

**Checkpoint**: `US1` MVP complete — `ng test lk --watch=false` passes `cn.spec.ts` and `ng build lk` succeeds.

---

## Phase 3: User Story 2 — Responsive Mobile Signal Service (Priority: P2)

**Goal**: Provide an SSR-safe, signal-based responsive viewport service (`MobileService` / `injectIsMobile()`) defaulting to `768px` with automatic `DestroyRef` cleanup.

**Independent Test**: Run `ng test lk --watch=false` for `mobile.service.spec.ts` with mocked `matchMedia` resize events and non-browser SSR platform simulation.

### Tests for User Story 2

- [x] T006 [P] [US2] Write unit tests for `MobileService` and `injectIsMobile()` covering `< 768px` initial state, `matchMedia` change reactivity, custom breakpoint queries, `DestroyRef` listener cleanup, and SSR (`isPlatformBrowser === false`) fallback in `projects/lk/src/lib/services/mobile.service.spec.ts`

### Implementation for User Story 2

- [x] T007 [US2] Implement `MobileService` (`isMobile` signal, `observeBreakpoint(maxWidthPx)` helper, `DestroyRef` cleanup, `isPlatformBrowser` guard) and `injectIsMobile()` in `projects/lk/src/lib/services/mobile.service.ts`
- [x] T008 [US2] Export `MobileService`, `MOBILE_BREAKPOINT`, and `injectIsMobile` from `projects/lk/src/public-api.ts`

**Checkpoint**: `US2` complete — `mobile.service.spec.ts` passes and `ng build lk` succeeds.

---

## Phase 4: User Story 3 — CSS-First Design Tokens & Runtime Theme System (Priority: P2)

**Goal**: Port all 24 Shadcn v4 `oklch` light/dark themes from `.ref/ui/apps/v4/registry/themes.ts` using pure CSS attribute selectors (`[data-theme="..."]`, `.dark`) + `@theme inline`, paired with a signal-based `ThemeService` (`light | dark | system`, theme switching, SSR-safe `localStorage` persistence).

**Independent Test**: Run `theme.service.spec.ts`, verify `ng build lk`, and run `buddhi scripts contrast` on semantic token pairs across light/dark modes.

### Tests & Contrast Verification for User Story 3

- [x] T009 [P] [US3] Write unit tests for `ThemeService` and `provideLkTheme()` covering `'light' | 'dark' | 'system'` mode switching, `resolvedMode` reactivity to `prefers-color-scheme`, `setTheme()` DOM `data-theme` updates, `localStorage` persistence + `SecurityError` fallback, and SSR safety in `projects/lk/src/lib/services/theme.service.spec.ts`

### Implementation for User Story 3

- [x] T010 [P] [US3] Define typed `ThemeDefinition`, `ThemeName`, `ThemeCategory`, and `THEMES` registry (all 24 themes from `.ref/ui/apps/v4/registry/themes.ts`) in `projects/lk/src/lib/tokens/themes.ts`
- [x] T011 [P] [US3] Verify/update `projects/lk/src/styles/tokens.css` with base `neutral` `:root` / `.dark` `oklch` variables, `@theme inline` Tailwind v4 mappings (including `--font-sans`, `--font-mono`, `--font-serif`, `--font-heading`), and `:focus-visible` ring defaults
- [x] T012 [P] [US3] Create `projects/lk/src/styles/themes.css` defining `[data-theme="<name>"]` and `[data-theme="<name>"].dark` CSS custom properties for all 24 Shadcn v4 themes
- [x] T013 [US3] Implement `ThemeService` and `provideLkTheme(config?)` (managing `mode`, `resolvedMode`, `theme`, `style`, `bodyFont`, `headingFont`, DOM attribute/class sync, safe `localStorage`) in `projects/lk/src/lib/services/theme.service.ts`
- [x] T014 [US3] Export `ThemeService`, `provideLkTheme`, `THEMES`, and theme types from `projects/lk/src/public-api.ts`
- [x] T015 [US3] Run `buddhi scripts contrast` / `check_contrast` on core semantic foreground/background pairs across light and dark modes; record pair matrix in `A11Y-DECISIONS.md` (and any upstream Shadcn deviations in `EXCEPTIONS.md`)

**Checkpoint**: `US3` complete — `theme.service.spec.ts` passes, `tokens.css` + `themes.css` validate contrast pairs, and `ng build lk` succeeds.

---

## Phase 5: User Story 4 — Style Presets & Typography/Icon Foundation (Priority: P3)

**Goal**: Support all 8 Shadcn v4 style presets (`vega`, `nova`, `maia`, `lyra`, `luma`, `mira`, `rhea`, `sera`), body/heading font presets from `.ref/ui/apps/v4/lib/font-definitions.ts`, and an accessible `LkIcon` wrapper around `lucide-angular`.

**Independent Test**: Run `icon.spec.ts` and `theme.service.spec.ts` style/font assertions, and verify `presets.css` + `index.css` build cleanly.

### Tests for User Story 4

- [x] T016 [P] [US4] Write unit tests for `LkIcon` covering `lucide-angular` rendering, `cva` size variants, `cn()` host class merging, decorative default (`aria-hidden="true"`, `focusable="false"`), and labeled mode (`role="img"`, `aria-label`) in `projects/lk/src/lib/components/icon/icon.spec.ts`

### Implementation for User Story 4

- [x] T017 [P] [US4] Define typed `StylePreset`, `StyleName`, and `STYLE_PRESETS` (`vega`, `nova`, `maia`, `lyra`, `luma`, `mira`, `rhea`, `sera`) in `projects/lk/src/lib/tokens/styles.ts`
- [x] T018 [P] [US4] Define typed `FontDefinition`, `FontName`, and `FONT_DEFINITIONS` mirroring `.ref/ui/apps/v4/lib/font-definitions.ts` in `projects/lk/src/lib/tokens/fonts.ts`
- [x] T019 [P] [US4] Create `projects/lk/src/styles/presets.css` defining `[data-style="..."]` radius/density variables for all 8 style presets plus `@media (prefers-reduced-motion: reduce)` guards, and compose `projects/lk/src/styles/index.css` (`@import "./tokens.css";`, `./themes.css`, `./presets.css`)
- [x] T020 [US4] Implement `LkIcon` component wrapping `lucide-angular` (`LucideAngularModule` / `LucideIconData`) with `cva` size/stroke variants, `cn()` class merging, and decorative vs. labeled ARIA attributes in `projects/lk/src/lib/components/icon/icon.ts`
- [x] T021 [US4] Wire style preset and font preset helpers in `ThemeService` (`projects/lk/src/lib/services/theme.service.ts`) and export `STYLE_PRESETS`, `FONT_DEFINITIONS`, `LkIcon`, and related types from `projects/lk/src/public-api.ts`

**Checkpoint**: `US4` complete — `ng test lk --watch=false` passes all library unit tests and `ng build lk` succeeds.

---

## Phase 6: User Story 5 — NgDoc Documentation & Interactive Stage 0 Showcase (Priority: P3)

**Goal**: Provide NgDoc pages in `projects/docs` documenting Stage 0 utilities, responsive service, design tokens/themes/styles/fonts (with a live keyboard-operable switcher), and `LkIcon`.

**Independent Test**: Run `ng build lk && ng build docs` with zero errors and verify `buddhi scripts verify-a11y` passes on Stage 0 docs templates.

### Implementation for User Story 5

- [x] T022 [US5] Update `projects/docs/src/styles.css` to import `../../lk/src/styles/index.css` and configure `provideLkTheme()` in `projects/docs/src/app/app.config.ts` if needed
- [x] T023 [P] [US5] Create Stage 0 NgDoc category in `projects/docs/src/app/docs/stage-0/ng-doc.category.ts`
- [x] T024 [P] [US5] Create Utilities (`cn()` & `cva`) NgDoc page (`ng-doc.page.ts` + `index.md`) in `projects/docs/src/app/docs/stage-0/utilities/`
- [x] T025 [P] [US5] Create Responsive Signal Service (`MobileService`) NgDoc page + live viewport demo component in `projects/docs/src/app/docs/stage-0/responsive/`
- [x] T026 [P] [US5] Create Theming, Tokens, Style Presets & Fonts NgDoc page + live keyboard-operable Theme/Mode/Style/Font switcher demo component in `projects/docs/src/app/docs/stage-0/theming/`
- [x] T027 [P] [US5] Create Icons (`LkIcon`) NgDoc page + decorative/labeled accessibility demo component in `projects/docs/src/app/docs/stage-0/icons/`

**Checkpoint**: `US5` complete — `ng build lk` and `ng build docs` succeed cleanly.

---

## Phase 7: Polish, Verification & Governance

**Purpose**: Full build/test validation, accessibility static gate, independent verification, and codebase documentation freshness.

- [x] T028 Run `ng build lk`, `ng test lk --watch=false`, and `ng build docs` via `terminal-runner` and confirm 0 failures
- [x] T029 Run `buddhi scripts verify-a11y` via `terminal-runner`, record release evidence in `REPORT.md`, and run an unprimed subagent verification check per `a11y` Rule 18
- [x] T030 Update `.buddhi/COMPONENTS.md` Stage 0 checkboxes (`0.1`–`0.5`) to mark Stage 0 complete and run `buddhi generate` to refresh the code graph

---

## Dependencies & Execution Order

- **Phase 1 (Setup)** → blocks all subsequent phases (`T001`–`T002`).
- **Phase 2 (`US1`: `cn` & `cva`)** → independent MVP slice (`T003`–`T005`).
- **Phase 3 (`US2`: `MobileService`)** → independent of `US1` (`T006`–`T008`).
- **Phase 4 (`US3`: Tokens, Themes & `ThemeService`)** → independent of `US1`/`US2` (`T009`–`T015`).
- **Phase 5 (`US4`: Style Presets, Fonts & `LkIcon`)** → `T016`–`T019` can run in parallel; `T020` uses `cn()` from `US1`; `T021` extends `ThemeService` from `US3`.
- **Phase 6 (`US5`: NgDoc Showcase)** → depends on `US1`–`US4` exports and stylesheets (`T022`–`T027`).
- **Phase 7 (Polish & Governance)** → depends on Phases 1–6 (`T028`–`T030`).
