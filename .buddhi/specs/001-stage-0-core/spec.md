# Feature Specification: Stage 0 — Core Utilities, Tokens & Theme System

**Feature Branch**: `001-stage-0-core`

**Created**: 2026-12-04

**Status**: Draft

**Input**: User description: "Implement Stage 0 (Core Utilities, Tokens & Theme System) as specified in `.buddhi/COMPONENTS.md`"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Class Merging & Variant Utilities (Priority: P1)

As a library author or consuming Angular developer, I want a `cn()` class-merging utility and `cva` variant helpers exported from `lk` so that every component can safely combine base classes, variant classes, and consumer-supplied host classes without Tailwind class conflicts.

**Why this priority**: Every Stage 1–6 component depends on `cn()` and `cva` to compose Tailwind v4 utility classes on host bindings without `ngClass`/`ngStyle`. This is the foundational MVP slice that unblocks all subsequent library code.

**Independent Test**: Can be fully tested in isolation via unit tests invoking `cn()` with conditional classes, arrays, falsy values, and conflicting Tailwind utilities (e.g., `px-2` overridden by `px-4`), plus verifying `lk` builds cleanly and exports the utilities from `projects/lk/src/public-api.ts`.

**Acceptance Scenarios**:

1. **Given** a list of class inputs containing strings, conditional objects, arrays, and falsy values, **When** `cn(...)` is called, **Then** it returns a single normalized space-delimited class string omitting falsy entries.
2. **Given** conflicting Tailwind utility classes (e.g., `cn('p-2 text-sm', 'p-4')`), **When** `cn(...)` is called, **Then** the later utility wins (`'text-sm p-4'`) via `tailwind-merge`.
3. **Given** a component defining variants with `cva` and merging a consumer `class` input via `cn(...)`, **When** the consumer passes an overriding utility class, **Then** the consumer class overrides the variant default cleanly.

---

### User Story 2 - Responsive Mobile Signal Service (Priority: P2)

As an Angular developer building responsive layouts and adaptive components (such as Sidebar, Sheet, and Drawer), I want an injectable, signal-based responsive service (`use-mobile` equivalent) that tracks whether the viewport is below the mobile breakpoint (`768px` by default) and works safely under SSR.

**Why this priority**: Adaptive layout primitives in later stages (especially Sidebar and Drawer) rely on a reactive, SSR-safe signal for mobile viewport detection.

**Independent Test**: Can be fully tested via unit tests mocking `matchMedia` / `BreakpointObserver` viewport changes and verifying the exposed signal updates reactively, cleans up listeners on destroy, and returns a deterministic default without throwing when `window` / `matchMedia` is unavailable (SSR).

**Acceptance Scenarios**:

1. **Given** a browser viewport narrower than `768px`, **When** a component reads the mobile signal from the service, **Then** the signal evaluates to `true`.
2. **Given** a browser viewport of `768px` or wider that is resized to `640px`, **When** the media query change event fires, **Then** the signal reactively updates from `false` to `true` without manual subscription boilerplate.
3. **Given** a custom breakpoint threshold (or default `768px`), **When** a consumer queries a breakpoint signal helper, **Then** it tracks that exact max-width threshold accurately.
4. **Given** a server-side rendering environment without `window.matchMedia`, **When** the service is instantiated, **Then** it initializes safely without throwing and defaults to `false`.

---

### User Story 3 - CSS-First Design Tokens & Runtime Theme System (Priority: P2)

As a consuming application developer, I want all Shadcn v4 `oklch` design tokens (light & dark modes across all base colors and accent themes from `.ref/ui/apps/v4/registry/themes.ts`) mapped via Tailwind v4 `@theme inline`, together with an Angular signal-based `ThemeService` to switch color mode (`light`, `dark`, `system`) and color themes at runtime with optional persistence.

**Why this priority**: Establishes the visual design system contract (`DESIGN.md`) and multi-theme foundation required before any UI component is styled or themed.

**Independent Test**: Can be fully tested by importing the library token stylesheets, toggling color mode (`light`/`dark`/`system`) and themes via `ThemeService` in unit tests and a live host page, and verifying the document root classes/attributes (`dark`, `data-theme`), resolved computed mode, storage persistence, and WCAG 2.2 AA contrast ratios.

**Acceptance Scenarios**:

1. **Given** an Angular app importing `lk` styles with default configuration, **When** rendered in light mode, **Then** the `neutral` `oklch` semantic CSS variables (`--background`, `--foreground`, `--primary`, `--border`, `--ring`, `--chart-*`, `--sidebar-*`, `--radius-*`) are active and mapped to Tailwind v4 utility classes (`bg-background`, `text-foreground`, etc.).
2. **Given** `ThemeService` is set to `'system'` mode, **When** the OS `prefers-color-scheme` preference changes from light to dark, **Then** the resolved mode signal updates to `'dark'` and the `.dark` class is applied to the document root.
3. **Given** a user selects any Shadcn v4 base or accent theme (e.g., `stone`, `zinc`, `mauve`, `olive`, `mist`, `taupe`, or accent themes from `themes.ts`), **When** `ThemeService.setTheme(name)` is called, **Then** the document root updates its theme attribute (`data-theme`) and all semantic CSS variables immediately reflect the chosen theme in both light and dark modes.
4. **Given** persistence is enabled, **When** the application reloads in a browser, **Then** the previously selected color mode and theme are restored without throwing in restricted storage environments (e.g., private browsing or SSR).

---

### User Story 4 - Style Presets & Typography/Icon Foundation (Priority: P3)

As a consuming application developer, I want support for all 8 Shadcn v4 style presets (`vega`, `nova`, `maia`, `lyra`, `luma`, `mira`, `rhea`, `sera`), font token presets (`--font-sans`, `--font-mono`, `--font-serif`, `--font-heading`), and a lightweight `lucide-angular` icon wrapper convention so that visual density, corner radii, typography, and accessible iconography are consistent across all components.

**Why this priority**: Completes parity with Shadcn v4's customization model (`styles.tsx` & `fonts.ts`) and standardizes icon accessibility and sizing before Stage 1 components introduce icons.

**Independent Test**: Can be tested independently by switching style presets and font presets via `ThemeService` (verifying `data-style` / font CSS variables update), verifying all 8 style presets and font metadata entries are exported, and rendering the icon wrapper in both decorative (`aria-hidden="true"`) and meaningful (`role="img"` + `aria-label`) modes.

**Acceptance Scenarios**:

1. **Given** the 8 Shadcn v4 style presets (`vega`, `nova`, `maia`, `lyra`, `luma`, `mira`, `rhea`, `sera`), **When** `ThemeService.setStyle(style)` is called, **Then** the root `data-style` attribute updates and style-specific CSS custom properties (such as radius and density/spacing scale) take effect without breaking semantic color tokens.
2. **Given** the exported font preset registry (`fonts.ts` mirror), **When** a font preset is selected for body or heading via `ThemeService`, **Then** the corresponding CSS font variable (`--font-sans`, `--font-mono`, `--font-serif`, or `--font-heading`) updates cleanly.
3. **Given** a decorative icon rendered with the `lk` icon wrapper/convention without a label, **When** inspected in the DOM, **Then** it carries `aria-hidden="true"` and `focusable="false"` so screen readers skip it.
4. **Given** a standalone meaningful icon rendered with an explicit accessible label, **When** inspected in the DOM, **Then** it exposes `role="img"` and `aria-label` matching the provided label.

---

### User Story 5 - NgDoc Documentation & Interactive Stage 0 Showcase (Priority: P3)

As a developer evaluating or adopting `angular.lk`, I want NgDoc documentation pages in `projects/docs` covering Stage 0 utilities, responsive signal service, design tokens, live theme/style/font switching, and icon conventions so I can inspect tokens, test themes interactively, and copy usage patterns.

**Why this priority**: Aligns with `.buddhi/COMPONENTS.md` Principle 3 (NgDoc documentation for every utility, hook, and theme token) and provides a live visual harness to verify light/dark modes, themes, and presets.

**Independent Test**: Can be tested by running `ng build docs` (and serving `projects/docs`), navigating to the Stage 0 NgDoc pages, and interactively switching color mode, theme, style preset, and font preset in the browser.

**Acceptance Scenarios**:

1. **Given** the `docs` application is built and served, **When** a user navigates to the Stage 0 documentation section (Theming / Tokens, Utilities, Responsive Service, Icons), **Then** each page renders without console errors and displays live interactive demos and API documentation.
2. **Given** the interactive Theme & Style Switcher demo in `projects/docs`, **When** a user switches between light/dark mode, base/accent themes, and the 8 style presets, **Then** the token swatches and preview surfaces update live in real time.

---

### Edge Cases

- **SSR / Non-Browser Execution**: `ThemeService` and the responsive mobile service MUST NOT throw when `window`, `document.defaultView`, `matchMedia`, or `localStorage` are undefined.
- **Restricted Storage**: If `localStorage` throws a `SecurityError` or `QuotaExceededError` (e.g., strict privacy mode), `ThemeService` MUST gracefully degrade to in-memory state without breaking theme switching.
- **Invalid Theme / Style / Font Identifiers**: Passing an unknown theme, style, or font key MUST fall back safely to the default (`neutral`, `vega`, default sans font) or reject via TypeScript union types without corrupting DOM attributes.
- **Reduced Motion & System Color Scheme**: Rapid OS color-scheme switches or `prefers-reduced-motion: reduce` MUST be respected without visual flicker or forced transitions.
- **Duplicate / Empty Class Inputs**: `cn()` receiving `undefined`, `null`, `false`, empty strings, or deeply nested arrays MUST return an empty string `""` when no classes remain.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001 (Class Merging & CVA)**: The `lk` library MUST export `cn(...inputs)` combining `clsx` and `tailwind-merge`, and expose/re-export `cva` and `VariantProps` conventions for component variant authoring.
- **FR-002 (Responsive Signal Service)**: The `lk` library MUST provide an injectable Angular signal service (`use-mobile` equivalent, default breakpoint `768px`) that reacts to viewport media query changes, cleans up listeners automatically via Angular's lifecycle (`DestroyRef`), and supports custom breakpoint queries.
- **FR-003 (Design Tokens & Base/Accent Themes)**: The `lk` library MUST ship CSS-first `oklch` design tokens and `@theme inline` Tailwind v4 mappings covering all Shadcn v4 themes from `.ref/ui/apps/v4/registry/themes.ts` (base colors including `neutral`, `stone`, `zinc`, `mauve`, `olive`, `mist`, `taupe`, plus all accent themes) for both light (`:root`) and dark (`.dark`) modes.
- **FR-004 (Runtime Theme Service)**: The `lk` library MUST provide an injectable, signal-based `ThemeService` (with optional provider configuration `provideLkTheme(...)`) managing color mode (`'light' | 'dark' | 'system'`), resolved color mode (`'light' | 'dark'`), active color theme, active style preset, and active font presets, synchronizing DOM classes/attributes (`dark`, `data-theme`, `data-style`, font variables) and optional `localStorage` persistence.
- **FR-005 (Style Presets)**: The `lk` library MUST export typed metadata and CSS token/attribute rules for all 8 Shadcn v4 style presets (`vega`, `nova`, `maia`, `lyra`, `luma`, `mira`, `rhea`, `sera`), adjusting radius and density variables cleanly without overriding semantic color contrast contracts.
- **FR-006 (Font Presets)**: The `lk` library MUST export typed font preset metadata mirroring `.ref/ui/apps/v4/registry/fonts.ts` & `font-definitions.ts` for body (`--font-sans`, `--font-mono`, `--font-serif`) and heading (`--font-heading`) typography roles, plus CSS `@theme inline` font mappings.
- **FR-007 (Icon Adapter Convention)**: The `lk` library MUST provide a lightweight `lucide-angular` icon wrapper/directive convention supporting consistent sizing, stroke width, `cn()` class merging, and accessible SVG attributes.
- **FR-008 (Public API & Package Exports)**: All Stage 0 utilities, services, tokens, types, and stylesheets MUST be exported cleanly from `projects/lk/src/public-api.ts` and `projects/lk/package.json` exports so both `projects/docs` and external consumers can import them without deep internal paths.
- **FR-009 (NgDoc Documentation)**: `projects/docs` MUST include NgDoc documentation pages and interactive live demos for Stage 0 (Utilities, Responsive Signal Service, Design Tokens & Themes, Style & Font Presets, Icon Adapter).

### Accessibility & Design System Requirements *(mandatory)*

- **A11Y-001 (Compliance Profile)**: Stage 0 targets **Standard (AA)** compliance (WCAG 2.2 AA / EN 301 549) per `.agents/skills/a11y/SKILL.md` and `DESIGN.md`.
- **A11Y-002 (Contrast Verification)**: Every semantic foreground/background token pair (`foreground`/`background`, `card-foreground`/`card`, `popover-foreground`/`popover`, `primary-foreground`/`primary`, `secondary-foreground`/`secondary`, `muted-foreground`/`muted`, `accent-foreground`/`accent`, `destructive`/`background`, `sidebar-foreground`/`sidebar`) across light and dark modes MUST be verified via `check_contrast` / `buddhi scripts contrast` to meet >= 4.5:1 for normal text and >= 3:1 for large text and UI components (borders, inputs, focus rings). Any intentional upstream Shadcn deviation MUST be documented in `EXCEPTIONS.md` or `A11Y-DECISIONS.md`.
- **A11Y-003 (Focus Visibility)**: Token and style preset stylesheets MUST preserve visible `:focus-visible` outlines (`>= 2px` using `--ring` with `2px` offset) and MUST NOT suppress native focus indicators.
- **A11Y-004 (Icon Semantics)**: The icon wrapper MUST default to `aria-hidden="true"` for decorative icons and require an explicit accessible name (`aria-label` + `role="img"`) when used as meaningful standalone imagery.
- **A11Y-005 (Docs Switcher Operability)**: Interactive theme/style/font controls in `projects/docs` MUST be 100% keyboard operable (`Tab`, `Enter`, `Space`, arrow keys where applicable), use native interactive elements (`<button>`, `<select>`), and expose current state to assistive technologies.
- **A11Y-006 (Reduced Motion)**: Any theme or style transition helpers MUST respect `@media (prefers-reduced-motion: reduce)`.

### Key Entities

- **ThemeDefinition**: Typed metadata for a Shadcn v4 color theme (`name`, `title`, `category: 'base' | 'accent'`, and light/dark `oklch` token maps).
- **StylePreset**: Typed metadata for one of the 8 Shadcn v4 visual styles (`name`, `title`, `description`, radius/density token profile).
- **FontDefinition**: Typed metadata for a typography preset (`name`, `title`, `type: 'sans' | 'mono' | 'serif'`, `family`, `variable`, `subsets`, optional `weight`).
- **ThemeConfig / ThemeState**: Runtime state managed by `ThemeService` (`mode: 'light' | 'dark' | 'system'`, `resolvedMode: 'light' | 'dark'`, `theme`, `style`, `bodyFont`, `headingFont`, `storageKey`).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: `ng build lk` succeeds with zero TypeScript or bundler errors, and all Stage 0 APIs and CSS entrypoints are resolvable from `lk`.
- **SC-002**: `ng test lk --watch=false` achieves 100% pass rate covering `cn()`, the responsive mobile service (including SSR and resize behavior), `ThemeService` (mode/theme/style/font switching, system preference sync, storage fallback), and the icon wrapper (decorative and labeled semantics).
- **SC-003**: `ng build docs` succeeds with zero errors, and all Stage 0 NgDoc pages render live interactive demos and token previews.
- **SC-004**: 100% of core semantic foreground/background color token pairs in light and dark modes pass WCAG 2.2 AA contrast verification (or have documented rationale per `a11y` rules), and `buddhi scripts verify-a11y` passes with zero CRITICAL or HIGH violations on Stage 0 templates.
- **SC-005**: Switching between light/dark mode, any of the ported color themes, and any of the 8 style presets updates rendered CSS custom properties instantaneously in a single change-detection/style pass with zero runtime errors.

## Assumptions

- Target Angular version is **Angular 22** (standalone & `OnPush` by default, signal primitives `input()`, `output()`, `model()`, `computed()`, `effect()`, `inject()`, `DestroyRef`).
- Tailwind CSS v4 CSS-first configuration (`@import "tailwindcss";` + `@theme inline`) is used across both `projects/lk` and `projects/docs`; no legacy `tailwind.config.js` is introduced.
- Existing `projects/lk/src/styles/tokens.css` (currently containing the `neutral` theme) will be evolved/extended rather than duplicated, preserving compatibility with `projects/docs/src/styles.css`.
- Font presets provide CSS variable tokens and metadata (`@fontsource` / Google Fonts references) without forcing external network font downloads inside the core `lk` library bundle.
- Full CLI `init` / `add` automation and registry JSON building remain in Stage 8; Stage 0 establishes the runtime library, stylesheets, metadata, and NgDoc showcase.
