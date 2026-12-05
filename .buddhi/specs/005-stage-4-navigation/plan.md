# Implementation Plan: Stage 4 — Navigation & Layout (12 Components)

**Branch**: `005-stage-4-navigation` | **Date**: 2026-12-04 | **Spec**: [spec.md](file:///C:/DevDojo/Buddhi/angular.lk/.buddhi/specs/005-stage-4-navigation/spec.md)

**Input**: Feature specification from `.buddhi/specs/005-stage-4-navigation/spec.md`

## Summary

Implement the 12 Stage 4 Navigation & Layout components (`Accordion`, `Collapsible`, `Tabs`, `Breadcrumb`, `Pagination`, `Dropdown Menu`, `Context Menu`, `Menubar`, `Navigation Menu`, `Scroll Area`, `Resizable`, and `Sidebar`) in `projects/lk` with Vitest unit tests, public barrel exports in `projects/lk/src/public-api.ts`, and interactive NgDoc pages and demos in `projects/docs`.

Technical approach:
- **Native Disclosure & Tabs (`Accordion`, `Collapsible`, `Tabs`)**: `Accordion` (`#37`) and `Collapsible` (`#38`) wrap native `<details>` / `<summary>` (`[name]` for single-open accordion grouping + controlled `open` `model()` signals) with pure-CSS `grid-template-rows` / `interpolate-size` expand/collapse transitions (no JS height measurement). `Tabs` (`#39`) uses native `<button role="tab">` and `role="tabpanel"` with roving `tabindex`, `horizontal`/`vertical` orientations, and `default`/`line` `cva` variants.
- **Semantic Wayfinding (`Breadcrumb`, `Pagination`)**: `Breadcrumb` (`#40`) and `Pagination` (`#41`) wrap semantic `<nav aria-label="...">`, `<ol>`/`<ul>`, `aria-current="page"`, ellipsis indicators, and `lkButton` variants, supporting static `href`, optional `RouterLink`, and `(click)` handlers.
- **Shared CDK Menu Seam (`Dropdown Menu`, `Context Menu`, `Menubar`)**: Powered by `@angular/cdk/menu` (`CdkMenu`, `CdkMenuBar`, `CdkMenuTrigger`, `CdkContextMenuTrigger`, `CdkMenuItem`, `CdkMenuItemCheckbox`, `CdkMenuItemRadio`, `CdkMenuGroup`) and `@angular/cdk/overlay`, backed by a shared internal `menu-variants.ts` style/primitive module so item variants (`default`/`destructive`, `inset`), checkbox/radio indicators, submenus, separators, labels, and shortcuts are never duplicated across the three menu components.
- **Mega-Menu (`Navigation Menu`)**: Powered by `@angular/cdk/overlay` + `buildConnectedPositions()` (from `overlay-positions.ts`) and roving focus, supporting both an animated shared `NavigationMenuViewport` (`viewport="true"`) and inline anchored popovers (`viewport="false"`), hover intent delay, and `ESC`/outside-click dismissal.
- **Layout & Shell (`Scroll Area`, `Resizable`, `Sidebar`)**:
  - `Scroll Area` (`#46`) wraps native `overflow: auto` viewports with custom overlay `ScrollBar` tracks/thumbs synchronized via `scroll` + `ResizeObserver` (with `jsdom`/SSR guards).
  - `Resizable` (`#47`) implements `ResizablePanelGroup`, `ResizablePanel`, and `ResizableHandle` with pointer drag + keyboard arrow-key resizing (`role="separator"`, `aria-valuenow`/`min`/`max`), `minSize`/`maxSize` clamping, and `collapsible` thresholds.
  - `Sidebar` (`#48`) composes `LkMobileService` (`use-mobile`), `LkSheet` (`<dialog>`), `LkTooltip`, `LkSeparator`, `LkSkeleton`, `LkInput`, and `LkButton` with `LkSidebarService` (`useSidebar`), `Cmd+B`/`Ctrl+B` shortcut, and SSR-safe `sidebar_state` cookie (+ optional `localStorage`) persistence.

## Technical Context

**Language/Version**: TypeScript ~6.0.2, Angular ^22.3.0 (standalone & `OnPush` by default, signal `input()` / `output()` / `model()` / `computed()` / `inject()`)

**Primary Dependencies**: `@angular/cdk` ^22.3.2 (`@angular/cdk/menu`, `@angular/cdk/overlay`, `@angular/cdk/a11y`), `@angular/router` ^22.3.0 (optional `RouterLink` interop), `class-variance-authority` ^0.7.1, `clsx` ^2.1.1, `tailwind-merge` ^3.7.3, `lucide-angular` ^1.0.0, Tailwind CSS v4 (`@tailwindcss/postcss` ^4.3.5)

**Storage**: `Sidebar` persists `sidebar_state` via SSR-safe `document.cookie` (7-day `max-age`) with optional `localStorage` mode; all other components use in-memory signal state.

**Testing**: Vitest ^5.0.0 with `jsdom` ^31.0.0 via `ng test lk --watch=false`

**Target Platform**: Modern evergreen browsers (Chrome, Firefox, Safari, Edge) + SSR-safe / `jsdom`-safe feature detection

**Project Type**: Angular 22 component library (`projects/lk`) + NgDoc documentation site (`projects/docs`)

**Performance Goals**: Zero layout thrashing during `Resizable` pointer drags (use `requestAnimationFrame` / direct percentage signal updates) and `Scroll Area` scroll sync; `OnPush` + fine-grained signals across all 12 components.

**Constraints**:
- Zero `ngClass` / `ngStyle` — use `class` / `style` bindings with `cn(...)`.
- Zero hardcoded hex/RGB colors — use `DESIGN.md` `oklch` CSS variables (including existing `--sidebar-*` tokens in `projects/lk/src/styles/tokens.css`).
- Guard `document`, `window.matchMedia`, `ResizeObserver`, `localStorage`, and `document.cookie` with `isPlatformBrowser(PLATFORM_ID)` / feature detection for SSR and `jsdom`.

**Scale/Scope**: 12 UI components + 1 injectable service (`LkSidebarService`) + 1 shared internal menu variant helper (`menu-variants.ts`) + 12 Vitest spec files + 12 NgDoc documentation pages with live demos.

## AGENTS.md & DESIGN.md Compliance Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] **Project build & test commands adhered to**: `ng build lk`, `ng build docs`, `ng test lk --watch=false`
- [x] **Architectural constraints respected**: Native HTML elements first (`<details>`/`<summary>`, `<button role="tab">`, `<nav>`/`<ol>`/`<ul>`, `overflow: auto`), `@angular/cdk/menu` + `@angular/cdk/overlay` fallback where native lacks menu/positioning ergonomics; Angular 22 signals; zero `ngClass`/`ngStyle`.
- [x] **No unapproved external dependencies introduced**: Uses only packages already declared in `package.json` (`@angular/cdk`, `@angular/router`, `lucide-angular`, `cva`, `clsx`, `tailwind-merge`).
- [x] **DESIGN.md compliance**: All components consume `projects/lk/src/styles/tokens.css` semantic tokens (`--background`, `--foreground`, `--popover`, `--accent`, `--border`, `--ring`, and `--sidebar-*`) with hairline borders, `--radius` scale, and unbroken `:focus-visible` outlines.

## Accessibility Strategy (WCAG 2.2 AA / EN 301 549)

Per `.agents/rules/a11y.md` and `.agents/skills/a11y/SKILL.md` (**Standard AA** profile):

1. **Disclosure & Tabs (`Accordion`, `Collapsible`, `Tabs`)** (`guide-tabs-accordion.md`):
   - `Accordion` / `Collapsible`: Native `<details>` + `<summary>` ensures `Enter`/`Space` toggling, built-in expanded/collapsed announcement, and `Tab` skipping of closed panels.
   - `Tabs`: `role="tablist"` (`aria-orientation`), `<button role="tab">` (`aria-selected`, `aria-controls`, roving `tabindex="0" | "-1"`), and `role="tabpanel"` (`aria-labelledby`, `tabindex="0"` when panel lacks an initial focusable element). `ArrowLeft`/`ArrowRight` (horizontal) or `ArrowUp`/`ArrowDown` (vertical), `Home`, and `End` move focus cleanly.
2. **Wayfinding (`Breadcrumb`, `Pagination`)** (`guide-navigation.md`):
   - Distinguishing `<nav aria-label="breadcrumb">` and `<nav role="navigation" aria-label="pagination">`.
   - `aria-current="page"` on active breadcrumb/pagination items; `aria-hidden="true"` on decorative separators and ellipses with `<span class="sr-only">` labels (`"More"`, `"More pages"`).
3. **Menus & Mega-Menus (`Dropdown Menu`, `Context Menu`, `Menubar`, `Navigation Menu`)**:
   - `@angular/cdk/menu` manages `role="menu"`, `role="menubar"`, `role="menuitem"`, `role="menuitemcheckbox"` (`aria-checked`), `role="menuitemradio"`, roving focus, typeahead, `ESC` dismissal, and focus return to trigger.
   - `Navigation Menu` supports click/keyboard activation (never hover-only), `aria-expanded`, `ESC` close, and `ArrowLeft`/`ArrowRight` roving focus across top-level items.
4. **Scroll & Resize (`Scroll Area`, `Resizable`)** (`guide-drag-drop.md`):
   - `Scroll Area` viewport is keyboard-scrollable (`tabindex="0"` when scrollable) with a visible `--ring` focus outline.
   - `ResizableHandle` renders a focusable `role="separator"` (`tabindex="0"`) with `aria-orientation`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, descriptive `aria-label`, and keyboard arrow-key / `Home` / `End` / `Enter` (collapse toggle) controls so dragging is never the sole mechanism (SC 2.1.1 & 2.5.7).
5. **Sidebar (`Sidebar`)** (`guide-navigation.md`, `guide-responsive-mobile.md`):
   - Uses `<aside>` / `<nav aria-label="...">` landmarks, `LkSheet` (`<dialog>` focus trap) on mobile, `aria-expanded` on `SidebarTrigger`, `aria-current="page"` on active `SidebarMenuButton`, and unbroken `--sidebar-ring` `:focus-visible` outlines.
6. **Governance & Verification Gate**:
   - Record key Stage 4 A11Y pattern decisions (e.g., `Accordion` native `<details>` + `[name]`, `Tabs` roving tabindex, `ResizableHandle` keyboard separator) in [A11Y-DECISIONS.md](file:///C:/DevDojo/Buddhi/angular.lk/A11Y-DECISIONS.md).
   - Run `buddhi scripts verify-a11y` via `terminal-runner` and `check_contrast` on any new token/variant pairs before sign-off.

## Architectural Trade-offs (3 Lenses)

- **Fewest-slices**: Sharing `menu-variants.ts` across `Dropdown Menu`, `Context Menu`, and `Menubar`, and reusing `overlay-positions.ts` + existing Stage 1–3 components (`LkSheet`, `LkTooltip`, `LkSeparator`, `LkSkeleton`, `LkInput`, `LkButton`, `LkMobileService`), minimizes code surface and keeps all 12 components consistent.
- **Risk-first**:
  1. *SSR & `jsdom` environment gaps*: `ResizeObserver`, `window.matchMedia`, `document.cookie`, and `localStorage` may be absent or unstubbed in SSR/`jsdom`. Guard all browser APIs with `isPlatformBrowser(PLATFORM_ID)` and `typeof ... !== 'undefined'` checks.
  2. *`Accordion` `[name]` support in `jsdom`*: Native `<details name="...">` exclusive-open behavior is not implemented in `jsdom`. Coordinate `single` mode in `LkAccordion` via a signal-backed active item ID in addition to setting `[name]` so both browser native behavior and Vitest `jsdom` tests work deterministically.
  3. *`Resizable` drag & constraint math*: Clamp panel sizes strictly to `[minSize, maxSize]` and normalize sibling deltas so fast pointer drags never produce negative widths or >100% totals.
- **Seam-quality**: Each component lives in its own folder under `projects/lk/src/lib/components/<name>/` with a clean public signal API (`input()`, `model()`, `output()`), `data-slot` attributes matching Shadcn v4, and zero leaked CDK internals in consumer templates.

## Project Structure

### Documentation (this feature)

```text
.buddhi/specs/005-stage-4-navigation/
├── spec.md              # Feature specification (/specify output)
├── plan.md              # This file (/spec-plan output)
└── tasks.md             # Phase 2 task breakdown (/spec-tasks output)
```

### Source Code (repository root)

```text
projects/lk/src/
├── public-api.ts                          # Export all 12 Stage 4 components + LkSidebarService
├── styles/
│   └── tokens.css                         # Existing --sidebar-* tokens + accordion/collapsible transition utilities
└── lib/
    ├── services/
    │   ├── sidebar.service.ts             # LkSidebarService (open, openMobile, state, toggle, cookie/storage)
    │   └── sidebar.service.spec.ts
    └── components/
        ├── accordion/                     # #37 Accordion (accordion.ts, accordion.spec.ts)
        ├── collapsible/                   # #38 Collapsible (collapsible.ts, collapsible.spec.ts)
        ├── tabs/                          # #39 Tabs (tabs.ts, tabs.spec.ts)
        ├── breadcrumb/                    # #40 Breadcrumb (breadcrumb.ts, breadcrumb.spec.ts)
        ├── pagination/                    # #41 Pagination (pagination.ts, pagination.spec.ts)
        ├── menu/                          # Shared internal menu-variants.ts (cva styles for #42–#44)
        ├── dropdown-menu/                 # #42 Dropdown Menu (dropdown-menu.ts, dropdown-menu.spec.ts)
        ├── context-menu/                  # #43 Context Menu (context-menu.ts, context-menu.spec.ts)
        ├── menubar/                       # #44 Menubar (menubar.ts, menubar.spec.ts)
        ├── navigation-menu/               # #45 Navigation Menu (navigation-menu.ts, navigation-menu.spec.ts)
        ├── scroll-area/                   # #46 Scroll Area (scroll-area.ts, scroll-area.spec.ts)
        ├── resizable/                     # #47 Resizable (resizable.ts, resizable.spec.ts)
        └── sidebar/                       # #48 Sidebar (sidebar.ts, sidebar.spec.ts)

projects/docs/src/app/pages/components/
├── accordion/                             # NgDoc page + live demos for each of the 12 components
├── collapsible/
├── tabs/
├── breadcrumb/
├── pagination/
├── dropdown-menu/
├── context-menu/
├── menubar/
├── navigation-menu/
├── scroll-area/
├── resizable/
└── sidebar/
```

**Structure Decision**: Follow the established `projects/lk/src/lib/components/<name>/` and `projects/docs/src/app/pages/components/<name>/` layout used in Stages 1–3, adding `projects/lk/src/lib/services/sidebar.service.ts` alongside `mobile.service.ts`, `theme.service.ts`, and `toast.service.ts`.

## Complexity Tracking

> No `AGENTS.md` or `DESIGN.md` violations. All 12 components use approved dependencies (`@angular/cdk`, `@angular/router`, `cva`, `clsx`, `tailwind-merge`, `lucide-angular`) and `DESIGN.md` `oklch` tokens.
