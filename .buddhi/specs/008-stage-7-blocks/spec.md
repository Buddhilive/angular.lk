# Feature Specification: Stage 7 — Blocks & NgDoc Showcase Examples

**Feature Branch**: `008-stage-7-blocks`

**Created**: 2026-12-05

**Status**: Draft

**Input**: User description: "Stage 7 — Blocks & NgDoc Showcase Examples as specified in .buddhi/COMPONENTS.md, referencing Shadcn UI at .ref/ui"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Authentication Blocks & Blocks Showcase Infrastructure (Priority: P1)

As a developer exploring `angular.lk`, I want to browse, preview (both inline and fullscreen), and copy-paste pre-built authentication page blocks (`login-01` through `login-05` and `signup-01` through `signup-05`, 10 blocks total) in a dedicated **Blocks** section of the NgDoc documentation site, so I can scaffold production-ready login and signup flows using `lk` primitives without building layouts from scratch.

**Why this priority**: Establishes the **Blocks** NgDoc category, block preview frame (responsive/fullscreen toggle, dark/light token inheritance), and fullscreen preview routing while delivering 10 self-contained authentication layouts as a standalone, immediately usable MVP.

**Independent Test**: Can be fully tested by building `projects/docs` (`ng build docs`), navigating to the **Blocks** category in NgDoc, opening each of the 10 authentication block pages (`login-01`..`05`, `signup-01`..`05`), verifying inline framed rendering, opening the fullscreen preview route, and submitting/interacting with the forms using keyboard navigation.

**Acceptance Scenarios**:

1. **Given** a user visits the NgDoc documentation site, **When** they open the **Blocks** category in the sidebar, **Then** they see pages for `login-01`..`login-05` and `signup-01`..`signup-05` with live inline framed previews and source tabs.
2. **Given** a user is viewing an authentication block page, **When** they click "Open Fullscreen" on the block preview, **Then** the block renders in a dedicated full-viewport route without NgDoc chrome, preserving theme tokens (light/dark) and responsive breakpoints.
3. **Given** a user interacts with any authentication block form via keyboard only, **When** they tab through inputs, checkboxes, buttons, and links, **Then** every interactive control has a visible `:focus-visible` ring, semantic `<label>` association, and accessible validation/form state using Angular 22 Signal Forms or Reactive Forms.

---

### User Story 2 - Sidebar & Dashboard Application Blocks (Priority: P2)

As a developer building an application shell or analytics dashboard, I want to preview and reuse all 16 Shadcn sidebar block layouts (`sidebar-01` through `sidebar-16`) and the full `dashboard-01` block in NgDoc, so I can adopt proven navigation shells (collapsible icon rails, nested trees, dual sidebars, inset layouts, calendars, breadcrumbs) and a complete dashboard composition built with `lk` components.

**Why this priority**: Application shells (`sidebar-01`..`16`) and `dashboard-01` are complex multi-component compositions (`lk-sidebar`, `lk-breadcrumb`, `lk-table`, `lk-chart`, `lk-card`, `lk-tabs`, `lk-calendar`, `lk-dropdown-menu`, `lk-collapsible`) that validate real-world composition of Stages 1–5 primitives.

**Independent Test**: Can be fully tested by navigating to `sidebar-01`..`16` and `dashboard-01` in NgDoc, verifying both inline framed previews and fullscreen routes, toggling sidebar collapse/mobile sheet behavior, and interacting with `dashboard-01` charts, tabs, and data table controls.

**Acceptance Scenarios**:

1. **Given** a user opens any `sidebar-01`..`sidebar-16` block page, **When** they toggle the sidebar trigger or resize to a mobile viewport (`< 768px`), **Then** the sidebar collapses/expands or transitions to a native `<dialog>`-backed mobile sheet via `use-mobile` without layout overflow.
2. **Given** a user opens `dashboard-01`, **When** they interact with the metric cards, interactive area chart time-range selector, tabs, and data table, **Then** all data visualizations (`lk-chart`) and table/filter controls update reactively via Angular signals.
3. **Given** a user opens any sidebar or dashboard block in fullscreen mode, **When** they inspect the rendered DOM and styles, **Then** all colors resolve through semantic `oklch` CSS variables from `DESIGN.md` (`projects/lk/src/styles/tokens.css`) in both light and dark modes.

---

### User Story 3 - NgDoc Live Component Examples (Priority: P3)

As a developer consulting component documentation in `projects/docs`, I want every component page under `projects/docs/src/app/docs/components/` to include all corresponding live examples ported from `.ref/ui/apps/v4/registry/new-york-v4/examples/` (~243 examples), so I can see every variant, composition pattern, and form integration live alongside copyable Angular 22 source code.

**Why this priority**: Expands each component's documentation from a single baseline demo to full Shadcn v4 example parity, maximizing discoverability of edge-case patterns (e.g., button sizes/variants, dialog/sheet positions, input-group addons, form validations, combobox/select compositions) without blocking the higher-priority Blocks MVP.

**Independent Test**: Can be fully tested per component page by verifying all `NgDocActions.demo(...)` entries render without runtime console errors, match `lk` component APIs, and pass `ng build docs`.

**Acceptance Scenarios**:

1. **Given** a component page in `projects/docs/src/app/docs/components/<component>/` has multiple examples in `.ref/ui/apps/v4/registry/new-york-v4/examples/`, **When** the user views that NgDoc page, **Then** the existing primary demo remains first and all additional ported examples appear in organized sections with live previews and Angular source tabs.
2. **Given** a Shadcn reference example uses React/Next.js idioms (`useState`, `react-hook-form`, Next.js `<Link>`, `asChild`), **When** it is ported to `angular.lk`, **Then** it uses idiomatic Angular 22 patterns (`signal()`, Signal Forms / Reactive Forms, `RouterLink`, directive host composition) with zero `ngClass`/`ngStyle`.

---

### Edge Cases

- **Missing or mock external assets**: Reference blocks/examples that reference placeholder avatars or cover images (e.g., `/avatars/shadcn.jpg`, `/placeholder.svg`) must resolve cleanly in `projects/docs` (using local bundled assets or clean SVG/CSS fallbacks) with zero 404 console errors.
- **Full-viewport fixed/sticky positioning inside inline NgDoc frames**: Blocks using `min-h-svh`, `fixed`, or `SidebarProvider` viewport assumptions must be contained cleanly within the inline preview frame (e.g., CSS containment / `transform` or scoped height) while still rendering true full-viewport in the fullscreen route.
- **SSR / Prerendering safety**: All block and example components must be safe under Angular's build/SSR environment (guarding `window`/`document` access if any, avoiding direct DOM queries outside `afterNextRender` or Angular signals).
- **Large example volume (~243 examples)**: Naming collisions between NgDoc demo component class names or selectors must be prevented by consistent kebab-case selectors (`app-<example-name>`) and PascalCase class names (`<ExampleName>Component`).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST add a **Blocks** NgDoc category under `projects/docs/src/app/docs/blocks/` containing standalone Angular 22 implementations of all **27** Shadcn v4 blocks from `.ref/ui/apps/v4/registry/new-york-v4/blocks/` (`login-01`..`login-05`, `signup-01`..`signup-05`, `sidebar-01`..`sidebar-16`, `dashboard-01`).
- **FR-002**: Block components MUST be structured under `projects/docs/src/app/docs/blocks/` as self-contained Angular 22 standalone components (no `standalone: true` or `OnPush` explicitly set, zero `ngClass`/`ngStyle`, using `lk` primitives, `cn()`, and `lucide-angular`) so Stage 8's registry builder can index them directly without bloating `projects/lk`'s core library bundle.
- **FR-003**: NgDoc block pages MUST provide an inline framed preview and a dedicated fullscreen preview route (without NgDoc navigation chrome) for every block, supporting light/dark theme switching.
- **FR-004**: System MUST port all **243** `.tsx` example files from `.ref/ui/apps/v4/registry/new-york-v4/examples/` into their corresponding existing NgDoc component pages under `projects/docs/src/app/docs/components/<component>/` (preserving each page's existing primary demo and adding the remaining examples via `NgDocActions.demo(...)`).
- **FR-005**: All ported blocks and examples MUST adapt React/Next.js-specific patterns (`useState`, `react-hook-form`, `zod`, Next.js `<Link>`, `asChild`) to idiomatic Angular 22 (`signal()`, `computed()`, `@if`/`@for`, `RouterLink`, Signal Forms / Reactive Forms, directive composition).
- **FR-006**: **Design System & Accessibility (A11Y) Requirement**: All blocks and showcase examples MUST adhere to `DESIGN.md` semantic `oklch` tokens (`projects/lk/src/styles/tokens.css`, hairline borders, unified radius scale, `Inter`/`JetBrains Mono` typography) and meet **WCAG 2.2 AA** / **EN 301 549** standards per the `a11y` skill — including 4.5:1 normal text and 3:1 UI/large-text contrast verified via `check_contrast` / `buddhi scripts contrast`, full keyboard operability (Tab, Enter, Space, Escape, Arrow keys), unbroken `:focus-visible` rings, semantic landmarks (`<main>`, `<nav>`, `<aside>`, `<form>`), and proper `<label>`/`aria-*` attributes, passing `buddhi scripts verify-a11y`.

### Key Entities

- **Block Showcase Item**: A standalone Angular 22 page composition (e.g., `login-01`, `sidebar-07`, `dashboard-01`) composed of `lk` components, optional sub-components/data files, an NgDoc page (`ng-doc.page.ts` + `index.md`), and a registered fullscreen preview route.
- **Component Example Demo**: A standalone Angular 22 demo component (`<name>-<variant>.component.ts`) registered in a component's `ng-doc.page.ts` `demos` map and rendered in `index.md` via `{{ NgDocActions.demo("...") }}`.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: **100% Block Parity (27/27)** — All 10 authentication blocks (`login-01`..`05`, `signup-01`..`05`), 16 sidebar blocks (`sidebar-01`..`16`), and `dashboard-01` are implemented, documented in NgDoc, and viewable both inline and fullscreen.
- **SC-002**: **100% Example Parity (243/243)** — Every `.tsx` example in `.ref/ui/apps/v4/registry/new-york-v4/examples/` has a corresponding live Angular 22 NgDoc demo in `projects/docs/src/app/docs/components/`.
- **SC-003**: **Clean Build & Zero Regressions** — `ng build lk`, `ng build docs`, and `ng test lk --watch=false` complete with exit code `0` and zero broken routes or missing asset errors.
- **SC-004**: **Accessibility Gate** — All new block and example surfaces pass `buddhi scripts verify-a11y` and WCAG 2.2 AA contrast/keyboard checks in both light and dark themes.

## Assumptions

- All Stage 0–6 `lk` components and `lucide-angular` icons required by the 27 blocks and 243 examples are already implemented in `projects/lk`; if any minor `lk` component gap is discovered during implementation, it will be flagged in `/spec-plan`.
- `packages/cli` and `registry.json` generation belong to **Stage 8** and are out of scope for Stage 7, though Stage 7's folder structure under `projects/docs/src/app/docs/blocks/` will keep blocks cleanly organized for Stage 8 indexing.
- Mock data (e.g., dashboard metrics, sidebar user profiles, calendar events, chart series) uses static in-memory TypeScript data rather than live backend APIs.
