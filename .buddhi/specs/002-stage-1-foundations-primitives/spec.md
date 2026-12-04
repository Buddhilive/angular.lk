# Feature Specification: Stage 1 — Foundations & Primitives (12 Components)

**Feature Branch**: `002-stage-1-foundations-primitives`

**Created**: 2026-12-04

**Status**: Draft

**Input**: User description: "Implement Stage 1 - Foundations & Primitives (12 Components) as in `.buddhi/COMPONENTS.md`. Refer the Shadcn project at `.ref/ui`."

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Core Interactive & Form Primitives (`Button`, `Button Group`, `Badge`, `Label`) (Priority: P1)

As an Angular application developer using `angular.lk`, I want native-first, variant-driven `Button`, `Button Group`, `Badge`, and `Label` primitives so I can build accessible primary/secondary actions, segmented button bars, status indicators, and form labels with full Tailwind v4 theme and dark-mode parity with Shadcn UI v4.

**Why this priority**: These four primitives are the most frequently used UI elements in any application and are direct dependencies for almost all higher-level components (forms, dialogs, alerts, cards, navigation). Shipping them first delivers an immediately usable MVP slice.

**Independent Test**: Can be fully tested by rendering `<button lkButton>`, `<a lkButton>`, `<lk-button-group>`, `<span lkBadge>`/`<lk-badge>`, and `<label lkLabel>` across all variants, sizes, orientations, and disabled/invalid states in unit tests and verifying DOM semantics, `data-slot` attributes, computed classes, and keyboard/focus behavior.

**Acceptance Scenarios**:

1. **Given** a native `<button lkButton>` or `<a lkButton>` element, **When** `variant` (`default`, `destructive`, `outline`, `secondary`, `ghost`, `link`) and `size` (`default`, `xs`, `sm`, `lg`, `icon`, `icon-xs`, `icon-sm`, `icon-lg`) inputs are bound, **Then** the host element renders with `data-slot="button"`, `data-variant`, `data-size`, merged `cva` + consumer classes via `cn()`, and native keyboard/focus-visible behavior.
2. **Given** a `<lk-button-group>` containing multiple `button[lkButton]` elements (and optional `[lkButtonGroupText]` / `<lk-button-group-separator>`), **When** `orientation` is `horizontal` (default) or `vertical`, **Then** the container sets `role="group"`, `data-slot="button-group"`, and `data-orientation`, seamlessly collapses inner borders/radii between adjacent items, and raises the focused child above siblings on `:focus-visible`.
3. **Given** a `<lk-badge>` or `<a lkBadge>` / `<span lkBadge>` element, **When** `variant` (`default`, `secondary`, `destructive`, `outline`, `ghost`, `link`) is applied, **Then** it renders `data-slot="badge"` and `data-variant`, and applies interactive hover styles when attached to an anchor element.
4. **Given** a `<label lkLabel [for]="inputId">` paired with an input, **When** the label is clicked or the associated control is disabled (via `peer-disabled` or parent `data-disabled="true"`), **Then** native `<label>` focus association works and disabled visual styling applies automatically.

---

### User Story 2 - Layout, Structure & Feedback Primitives (`Separator`, `Skeleton`, `Spinner`, `Kbd`, `Aspect Ratio`) (Priority: P2)

As an Angular application developer, I want lightweight structural and feedback primitives (`Separator`, `Skeleton`, `Spinner`, `Kbd`, `Aspect Ratio`) so I can divide content sections, indicate loading states accessibly, display keyboard shortcuts, and lock media aspect ratios using pure CSS and native HTML without overlay overhead.

**Why this priority**: These five primitives are zero-dependency building blocks used inside layouts, loading placeholders, tooltips, command palettes, and media cards across later stages.

**Independent Test**: Can be fully tested by rendering each primitive with its inputs (`orientation`, `decorative`, `ratio`, `aria-label`, custom classes) in unit tests and verifying semantic roles, CSS `aspect-ratio`, reduced-motion classes, and `data-slot` hooks.

**Acceptance Scenarios**:

1. **Given** `<lk-separator>`, **When** `decorative` is `true` (default), **Then** the host exposes `role="none"` (or `aria-hidden="true"` without a separator role); **When** `decorative` is `false`, **Then** it exposes `role="separator"` and `aria-orientation` matching `orientation` (`horizontal` | `vertical`).
2. **Given** `<lk-skeleton>`, **When** rendered as a loading placeholder with custom dimensions via `class`, **Then** it renders `data-slot="skeleton"` with `bg-accent`, rounded corners, and `motion-safe:animate-pulse` (respecting `prefers-reduced-motion`).
3. **Given** `<lk-spinner>`, **When** rendered, **Then** it renders an SVG spinner with `role="status"`, default `aria-label="Loading"` (overrideable via input/attribute), and `motion-safe:animate-spin`.
4. **Given** `<kbd lkKbd>` and `<lk-kbd-group>` (or `kbd[lkKbdGroup]`), **When** composed to show shortcuts (e.g., `⌘` + `K`), **Then** native `<kbd>` semantics and `data-slot="kbd"` / `data-slot="kbd-group"` styling apply, including tooltip-aware contrast overrides.
5. **Given** `<lk-aspect-ratio [ratio]="16 / 9">`, **When** wrapping an image or media child, **Then** the container enforces CSS `aspect-ratio` matching `ratio` with `data-slot="aspect-ratio"` and projects child content cleanly.

---

### User Story 3 - Bidirectionality & Composite Content Primitives (`Direction`, `Empty`, `Item`) (Priority: P2)

As an Angular application developer, I want a signal-based text direction directive/service (`Direction`) and semantic composite containers (`Empty` and `Item`) so I can support RTL/LTR layouts, structured empty states, and consistent list/row items without reinventing layout boilerplate.

**Why this priority**: `Direction` establishes RTL/LTR context needed by all upcoming interactive components (tabs, menus, drawers, carousels), while `Empty` and `Item` standardize list rows and zero-data states mirroring Shadcn UI v4.

**Independent Test**: Can be fully tested by nesting `[lkDirection]` containers and reading the active direction signal via DI, rendering `<lk-empty>` with its 5 sub-parts, and rendering `<lk-item-group>` / `<lk-item>` (and `a[lkItem]`) with variants, sizes, media, content, actions, and separators.

**Acceptance Scenarios**:

1. **Given** an element with `[lkDirection]="'rtl'"` (or `'ltr'`), **When** a descendant component injects the direction signal/service, **Then** the host sets the native `dir` attribute and the descendant reactively receives `'rtl'` (supporting nested overrides without leaking to ancestors).
2. **Given** `<lk-empty>` composed with `<lk-empty-header>`, `<lk-empty-media [variant]="'icon'">`, `<lk-empty-title>`, `<lk-empty-description>`, and `<lk-empty-content>`, **When** rendered, **Then** each slot renders its corresponding `data-slot` (`empty`, `empty-header`, `empty-icon`, `empty-title`, `empty-description`, `empty-content`) with centered responsive spacing and border styling.
3. **Given** `<lk-item-group>` containing `<lk-item>` or `<a lkItem>` elements with `variant` (`default`, `outline`, `muted`) and `size` (`default`, `sm`), **When** composed with `<lk-item-media>` (`default`, `icon`, `image`), `<lk-item-content>`, `<lk-item-title>`, `<lk-item-description>`, `<lk-item-actions>`, `<lk-item-header>`, `<lk-item-footer>`, and `<lk-item-separator>`, **Then** `ItemGroup` sets `role="list"`, each item applies `data-slot="item"` with variant/size attributes, and interactive anchor items show hover and `:focus-visible` states.

---

### User Story 4 - Component Documentation & Interactive Showcases (Priority: P3)

As a developer evaluating or adopting `angular.lk`, I want dedicated NgDoc documentation pages with live interactive demos for all 12 components under a `Components` section in `projects/docs` so I can preview variants, inspect usage code, and copy idiomatic Angular 22 templates.

**Why this priority**: Documentation and live demos verify real-world ergonomics, dark-mode/theme switching, and accessibility across all 12 components, and fulfill the library's documentation-first standard.

**Independent Test**: Can be fully tested by building the docs app (`ng build docs`) and verifying that all 12 component pages render under `projects/docs/src/app/docs/components/` with interactive demos and zero references to internal stage numbers.

**Acceptance Scenarios**:

1. **Given** the `projects/docs` NgDoc application, **When** a user navigates to the **Components** sidebar category, **Then** all 12 components (`Aspect Ratio`, `Badge`, `Button`, `Button Group`, `Direction`, `Empty`, `Item`, `Kbd`, `Label`, `Separator`, `Skeleton`, `Spinner`) appear as individual pages with live Angular demos and code examples.
2. **Given** any component documentation page or demo, **When** inspected for copy and navigation labels, **Then** no internal roadmap labels (e.g., "Stage 0", "Stage 1") appear in user-facing documentation titles, categories, or prose.

---

### Edge Cases

- **Class merging & overrides**: Passing custom utility classes (e.g., `class="bg-blue-500 px-8"`) to any component or directive MUST merge cleanly via `cn()` (`tailwind-merge`) so consumer classes override conflicting defaults without stripping unrelated variant classes.
- **Disabled anchor buttons (`a[lkButton]`)**: Native `<a>` elements do not support the HTML `disabled` attribute; when a disabled state is applied to `a[lkButton]` (or `[attr.aria-disabled]="true"`), styling MUST reflect disabled opacity/pointer-events and prevent accidental interaction.
- **Invalid state styling (`aria-invalid="true"`)**: `Button`, `Badge`, and focusable `Item` elements MUST apply destructive border and focus-ring tokens when `aria-invalid="true"` is present.
- **Nested `ButtonGroup`**: Placing a `<lk-button-group>` directly inside another `<lk-button-group>` MUST add spacing (`gap-2`) between child groups rather than collapsing their outer radii together.
- **Reduced motion (`prefers-reduced-motion: reduce`)**: `Skeleton` (`animate-pulse`) and `Spinner` (`animate-spin`) MUST honor `prefers-reduced-motion` (e.g., `motion-safe:animate-pulse` / `motion-safe:animate-spin` or reduced-motion fallback) so vestibular-sensitive users are not harmed.
- **Invalid `AspectRatio` values**: If `ratio` is omitted, `0`, `NaN`, or negative, `<lk-aspect-ratio>` MUST safely fall back to `1` (`1 / 1`) rather than producing an invalid CSS `aspect-ratio` value.
- **SSR & Hydration safety**: `[lkDirection]` and any `document`/`window` reads MUST use Angular's `DOCUMENT` injection token and `isPlatformBrowser` guards so all 12 primitives render cleanly under SSR without runtime errors.
- **Optional compound sub-parts**: Omitting optional slots in `Empty` (e.g., no `EmptyMedia` or `EmptyContent`) or `Item` (e.g., no `ItemMedia`, `ItemHeader`, `ItemFooter`, or `ItemActions`) MUST NOT leave broken spacing, stray dividers, or empty DOM wrappers.
- **Multi-theme & preset compatibility**: Switching `.dark`, `data-theme`, or `data-style` via `ThemeService` MUST automatically restyle all 12 components using semantic CSS variables (`DESIGN.md`) with zero hardcoded hex/RGB colors.

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001 (Library Architecture & Angular 22 Idioms)**: All 12 primitives MUST be implemented in `projects/lk/src/lib/components/<component-name>/` as standalone Angular 22 components/directives (omitting explicit `standalone: true` and `ChangeDetectionStrategy.OnPush` as they are defaults), using signal APIs (`input()`, `computed()`, `inject()`), `host` metadata bindings, and native control flow (`@if`, `@for`, `@switch`), with zero `ngClass` or `ngStyle`.
- **FR-002 (Class Merging & CVA Parity)**: Every component and directive MUST accept consumer classes (merging via `cn()` from `projects/lk/src/lib/utils/cn.ts`) and export its `cva` variant helper and TypeScript variant union types (`buttonVariants`, `buttonGroupVariants`, `badgeVariants`, `emptyMediaVariants`, `itemVariants`, `itemMediaVariants`) mirroring `.ref/ui/apps/v4/registry/new-york-v4/ui/`.
- **FR-003 (Native-First & Polymorphic Directive Strategy)**:
  - Polymorphic / native-element primitives MUST be implemented as attribute directives (or dual element + attribute selectors where appropriate) so consumers retain native HTML semantics without extra wrapper elements:
    - `Button`: `button[lkButton], a[lkButton]`
    - `Badge`: `lk-badge, [lkBadge]`
    - `Label`: `label[lkLabel]`
    - `Kbd`: `kbd[lkKbd]` (plus `lk-kbd-group, [lkKbdGroup]`)
    - `Direction`: `[lkDirection]` (with hierarchical DI signal provider + `injectDirection()` helper)
    - `ButtonGroupText`: `lk-button-group-text, [lkButtonGroupText]`
    - `Item`: `lk-item, [lkItem]`
  - Structural/container primitives (`lk-button-group`, `lk-button-group-separator`, `lk-separator`, `lk-skeleton`, `lk-spinner`, `lk-aspect-ratio`, `lk-empty` + sub-parts, `lk-item-group` + sub-parts) MUST apply host styling directly with `data-slot` attributes matching Shadcn UI v4.
- **FR-004 (Button & Button Group)**:
  - `Button` MUST support `variant` (`default | destructive | outline | secondary | ghost | link`) and `size` (`default | xs | sm | lg | icon | icon-xs | icon-sm | icon-lg`) with `data-slot="button"`, `data-variant`, and `data-size`.
  - `ButtonGroup` MUST support `orientation` (`horizontal | vertical`), `role="group"`, `data-slot="button-group"`, `data-orientation`, `ButtonGroupText`, and `ButtonGroupSeparator` (reusing `Separator` with default `orientation="vertical"`).
- **FR-005 (Badge & Label)**:
  - `Badge` MUST support `variant` (`default | secondary | destructive | outline | ghost | link`) with `data-slot="badge"` and `data-variant`, including anchor hover states (`[a&]:hover:*` equivalent).
  - `Label` MUST style native `<label>` with `data-slot="label"`, `select-none`, and disabled peer/group states.
- **FR-006 (Separator, Skeleton, Spinner, Kbd, Aspect Ratio)**:
  - `Separator` MUST support `orientation` (`horizontal | vertical`, default `horizontal`) and `decorative` (`boolean`, default `true`), toggling `role="none"` vs `role="separator"` + `aria-orientation`.
  - `Skeleton` MUST render `data-slot="skeleton"` with `bg-accent`, `rounded-md`, and `motion-safe:animate-pulse`.
  - `Spinner` MUST render an accessible loading SVG (`lucide-angular` `Loader2` or inline SVG matching `LkIcon` conventions) with `role="status"`, configurable `aria-label` (default `"Loading"`), and `motion-safe:animate-spin`.
  - `Kbd` and `KbdGroup` MUST render `data-slot="kbd"` and `data-slot="kbd-group"` with monospace styling and tooltip contrast adaptation.
  - `AspectRatio` MUST accept a numeric `ratio` input (default `1`) and apply native CSS `aspect-ratio` on `data-slot="aspect-ratio"`.
- **FR-007 (Direction, Empty, Item)**:
  - `Direction` (`[lkDirection]`) MUST accept `'ltr' | 'rtl'`, bind the native `dir` host attribute, and expose a reactive signal via Angular DI (`DirectionService` / `LK_DIRECTION` / `injectDirection()`) that falls back to document direction or `'ltr'`.
  - `Empty` MUST export all 6 sub-parts (`LkEmpty`, `LkEmptyHeader`, `LkEmptyMedia` with `variant: 'default' | 'icon'`, `LkEmptyTitle`, `LkEmptyDescription`, `LkEmptyContent`) with matching `data-slot` attributes.
  - `Item` MUST export all 10 sub-parts (`LkItemGroup` with `role="list"`, `LkItemSeparator`, `LkItem` with `variant: 'default' | 'outline' | 'muted'` and `size: 'default' | 'sm'`, `LkItemMedia` with `variant: 'default' | 'icon' | 'image'`, `LkItemContent`, `LkItemTitle`, `LkItemDescription`, `LkItemActions`, `LkItemHeader`, `LkItemFooter`) with matching `data-slot` attributes.
- **FR-008 (Public API & Exports)**: All 12 primitives, their sub-parts, `cva` variant functions, types, and `Direction` DI utilities MUST be exported from `projects/lk/src/public-api.ts` (and organized cleanly via per-component barrel `index.ts` files).
- **FR-009 (Unit Testing)**: Every component/directive MUST have a co-located `*.spec.ts` unit test suite verifying default rendering, variant/size/orientation class generation, `cn()` class overrides, `data-slot` attributes, ARIA roles/attributes, and edge cases.
- **FR-010 (NgDoc Documentation)**: All 12 components MUST be documented under `projects/docs/src/app/docs/components/<component-name>/` under a `Components` NgDoc category (`ng-doc.category.ts`), each with `ng-doc.page.ts`, `index.md`, and live Angular demo component(s). User-facing documentation MUST NOT mention internal roadmap stage numbers (e.g., "Stage 0", "Stage 1").

### Accessibility & Design System Requirements *(mandatory)*

- **FR-A11Y-001 (Compliance Profile — WCAG 2.2 AA / EN 301 549)**: All 12 primitives MUST conform to the **Standard (AA)** accessibility profile defined in `.agents/skills/a11y/SKILL.md` and `DESIGN.md`:
  - **Contrast**: All foreground/background pairs MUST derive from `DESIGN.md` / `projects/lk/src/styles/tokens.css` semantic `oklch` tokens meeting WCAG 2.2 AA (>= 4.5:1 normal text, >= 3:1 large text & UI components), verified via `buddhi scripts contrast` or MCP `check_contrast` (never estimated).
  - **Keyboard & Focus**: Every interactive element (`button[lkButton]`, `a[lkButton]`, `a[lkBadge]`, `a[lkItem]`) MUST be 100% keyboard operable (`Tab`, `Enter`, `Space`) with an unbroken `:focus-visible` ring (`--ring`, >= 2px, >= 3:1 contrast) and zero `outline: none` without a visible replacement.
  - **Semantic HTML & ARIA Hygiene**: Use native HTML elements (`<button>`, `<a>`, `<label>`, `<kbd>`) without redundant ARIA roles (no `role="button"` on `<button>`), proper `role="group"` on `ButtonGroup`, `role="list"` on `ItemGroup`, `role="status"` + `aria-label` on `Spinner`, and `role="none"` vs `role="separator"` + `aria-orientation` on `Separator`.
  - **Target Size**: Default interactive controls (`Button` `default`/`lg`/`icon`/`icon-lg`) MUST meet >= 24×24px (WCAG 2.5.8 AA); compact `xs`/`icon-xs` (24×24px) sizes remain >= 24×24px.
  - **Motion**: Animated primitives (`Skeleton`, `Spinner`) MUST respect `prefers-reduced-motion`.
  - **Verification Gate**: Before delivery, run `buddhi scripts verify-a11y` via `terminal-runner` and perform `fresh-context` verification with an unprimed subagent per `.agents/skills/a11y/SKILL.md`.
- **FR-DESIGN-001 (Design Token Fidelity)**: All styling MUST strictly use semantic Tailwind v4 tokens defined in `DESIGN.md` and `projects/lk/src/styles/tokens.css` (`bg-background`, `text-foreground`, `bg-primary`, `text-primary-foreground`, `bg-muted`, `text-muted-foreground`, `bg-destructive`, `border-border`, `ring-ring`, `--radius-*`) with zero hardcoded hex/RGB colors.

### Key Entities (Primitives Catalog)

| # | Primitive | Angular Selector(s) | Sub-parts / Exports | Shadcn Reference |
|---|-----------|---------------------|---------------------|------------------|
| 1 | **Button** | `button[lkButton], a[lkButton]` | `LkButton`, `buttonVariants`, `ButtonVariant`, `ButtonSize` | `ui/button.tsx` |
| 2 | **Button Group** | `lk-button-group`, `[lkButtonGroupText]`, `lk-button-group-separator` | `LkButtonGroup`, `LkButtonGroupText`, `LkButtonGroupSeparator`, `buttonGroupVariants` | `ui/button-group.tsx` |
| 3 | **Badge** | `lk-badge, [lkBadge]` | `LkBadge`, `badgeVariants`, `BadgeVariant` | `ui/badge.tsx` |
| 4 | **Label** | `label[lkLabel]` | `LkLabel` | `ui/label.tsx` |
| 5 | **Separator** | `lk-separator` | `LkSeparator`, `SeparatorOrientation` | `ui/separator.tsx` |
| 6 | **Skeleton** | `lk-skeleton` | `LkSkeleton` | `ui/skeleton.tsx` |
| 7 | **Spinner** | `lk-spinner` | `LkSpinner` | `ui/spinner.tsx` |
| 8 | **Kbd** | `kbd[lkKbd]`, `lk-kbd-group, [lkKbdGroup]` | `LkKbd`, `LkKbdGroup` | `ui/kbd.tsx` |
| 9 | **Aspect Ratio** | `lk-aspect-ratio` | `LkAspectRatio` | `ui/aspect-ratio.tsx` |
| 10 | **Direction** | `[lkDirection]` | `LkDirection`, `LK_DIRECTION`, `injectDirection`, `TextDirection` | `ui/direction.tsx` |
| 11 | **Empty** | `lk-empty`, `lk-empty-header`, `lk-empty-media`, `lk-empty-title`, `lk-empty-description`, `lk-empty-content` | `LkEmpty`, `LkEmptyHeader`, `LkEmptyMedia`, `LkEmptyTitle`, `LkEmptyDescription`, `LkEmptyContent`, `emptyMediaVariants` | `ui/empty.tsx` |
| 12 | **Item** | `lk-item-group`, `lk-item-separator`, `lk-item, [lkItem]`, `lk-item-media`, `lk-item-content`, `lk-item-title`, `lk-item-description`, `lk-item-actions`, `lk-item-header`, `lk-item-footer` | `LkItemGroup`, `LkItemSeparator`, `LkItem`, `LkItemMedia`, `LkItemContent`, `LkItemTitle`, `LkItemDescription`, `LkItemActions`, `LkItemHeader`, `LkItemFooter`, `itemVariants`, `itemMediaVariants` | `ui/item.tsx` |

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001 (Library Build)**: `ng build lk` succeeds with 0 TypeScript or Angular compiler errors, exporting all 12 primitives and their sub-parts/types from `projects/lk/src/public-api.ts`.
- **SC-002 (Unit Test Coverage)**: `ng test lk --watch=false` passes 100% of specs across all 12 new primitives, covering variants, sizes, orientations, `cn()` overrides, ARIA attributes, and edge cases.
- **SC-003 (Docs Build & Showcase)**: `ng build docs` succeeds with 0 errors, exposing all 12 component pages and interactive demos under `projects/docs/src/app/docs/components/` with 0 user-facing mentions of internal stage numbers.
- **SC-004 (Accessibility Gate)**: `buddhi scripts verify-a11y` reports 0 CRITICAL and 0 HIGH accessibility violations across `projects/lk/src/lib/components/` and component demos, and all interactive primitives pass WCAG 2.2 AA contrast and keyboard checks.
- **SC-005 (Theme & Token Parity)**: All 12 components visually adapt to light mode, `.dark` mode, base/accent themes, and style presets using semantic CSS tokens from `DESIGN.md` with 0 hardcoded color values.

---

## Assumptions

- **Stage 0 Foundation**: `cn()`/`cva` (`projects/lk/src/lib/utils/cn.ts`), `tokens.css`/`themes.css`/`presets.css`, `ThemeService`, `MobileService`, and `LkIcon` are already implemented and exported.
- **Zero Overlay Dependencies**: None of the 12 Stage 1 primitives require `@angular/cdk/overlay` or floating positioning; all rely on native HTML and CSS.
- **Icon Integration**: `Spinner` and icon-bearing demos leverage `lucide-angular` / `LkIcon` consistent with Stage 0 conventions.
- **Docs Restructuring Scope**: Existing `stage-0/` docs pages are not required to be refactored in this feature unless touched during `/spec-plan`, while all newly added component docs MUST live under `projects/docs/src/app/docs/components/` without stage numbering.
