# Implementation Plan: Stage 1 — Foundations & Primitives (12 Components)

**Branch**: `002-stage-1-foundations-primitives` | **Date**: 2026-12-04 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `.buddhi/specs/002-stage-1-foundations-primitives/spec.md`

---

## Summary

Implement the 12 foundational, zero-overlay UI primitives (`Button`, `Button Group`, `Badge`, `Label`, `Separator`, `Skeleton`, `Spinner`, `Kbd`, `Aspect Ratio`, `Direction`, `Empty`, `Item`) in `projects/lk` with full Shadcn UI v4 (`.ref/ui/apps/v4/registry/new-york-v4/ui/`) parity, Angular 22 signal-based native-first directives/components, co-located Vitest unit tests, WCAG 2.2 AA accessibility compliance, and NgDoc documentation + interactive demos under `projects/docs/src/app/docs/components/` (exposing no internal stage numbering).

---

## Technical Context

**Language/Version**: TypeScript `~6.0.2`, Angular `^22.3.0` (standalone & `OnPush` defaults, signal `input()` / `computed()` / `inject()`, `host` metadata bindings, native `@if` / `@for` / `@switch` control flow)

**Primary Dependencies**: `tailwindcss` (`^4.3.5`), `class-variance-authority` (`^0.7.1`), `clsx` (`^2.1.1`), `tailwind-merge` (`^3.7.3`), `lucide-angular` (`^1.0.0`), `@ng-doc/core` / `@ng-doc/app` (`22.2.1`)

**Storage**: N/A (stateless UI primitives; `Direction` uses Angular hierarchical DI + `DOCUMENT` token)

**Testing**: `ng test lk --watch=false` (Vitest `^5.0.0` + `jsdom` `^31.0.0` + `@analogjs/vite-plugin-angular`)

**Target Platform**: Modern browsers (Web, SSR/Hydration-safe via `DOCUMENT` & `isPlatformBrowser`)

**Project Type**: Multi-project Angular workspace (`projects/lk` library + `projects/docs` NgDoc app)

**Performance Goals**: Zero runtime overlay/CDK overhead; pure CSS + signal `computed()` host class bindings; tree-shakable per-component barrels

**Constraints**:
- Zero `ngClass` / `ngStyle` — use `cn()` (`clsx` + `tailwind-merge`) on `host` `[class]` bindings
- Zero hardcoded hex/RGB colors — use semantic CSS tokens from `projects/lk/src/styles/tokens.css` & `DESIGN.md`
- No `@angular/cdk/overlay` dependencies in Stage 1
- User-facing docs under `projects/docs/src/app/docs/components/` must not mention internal stage numbers

**Scale/Scope**: 12 components (27 exported directives/components + 6 `cva` variant helpers + DI utilities), 12+ co-located `*.spec.ts` suites, 12 NgDoc pages + live demos

---

## AGENTS.md & DESIGN.md Compliance Check

*GATE: Passed before implementation; re-verify after completion.*

- [x] **Project build & test commands adhered to**: `ng build lk`, `ng build docs`, `ng test lk --watch=false`
- [x] **Architectural constraints respected**: Native HTML elements first (`<button>`, `<a>`, `<label>`, `<kbd>`, `dir` attribute, CSS `aspect-ratio`); standalone & `OnPush` omitted (Angular 22 defaults); signal APIs + `host` bindings + `cn()`/`cva`; NgDoc documentation per component
- [x] **No unapproved external dependencies introduced**: Uses only existing `cva`, `clsx`, `tailwind-merge`, `lucide-angular`, and `@ng-doc/*`
- [x] **DESIGN.md tokens & contrast**: Uses `oklch` CSS variables (`--primary`, `--secondary`, `--muted`, `--accent`, `--destructive`, `--border`, `--ring`, `--radius-*`) with automatic `.dark` and theme preset support

---

## Architectural Lenses & Design Decisions

### 1. Fewest-Slices Delivery Order
Deliver in 4 independently verifiable slices aligned with `spec.md` priorities:
1. **Slice P1 (Core Interactive & Form Primitives)**: `Button`, `Button Group`, `Badge`, `Label`
2. **Slice P2a (Structure & Feedback Primitives)**: `Separator`, `Skeleton`, `Spinner`, `Kbd`, `Aspect Ratio`
3. **Slice P2b (Bidirectionality & Composite Content)**: `Direction`, `Empty`, `Item`
4. **Slice P3 (NgDoc Showcase)**: `Components` category + 12 component pages and interactive demos under `projects/docs/src/app/docs/components/`

### 2. Risk-First De-Risking
- **Disabled `a[lkButton]`**: Native `<a>` ignores `disabled`. `LkButton` will accept a `disabled = input(false, { transform: booleanAttribute })` input: on `<a>` when disabled, bind `attr.aria-disabled="true"`, `attr.tabindex="-1"`, and prevent click propagation (`(click)` host listener calling `preventDefault()` + `stopImmediatePropagation()`), while preserving native `[disabled]` behavior on `<button>`.
- **SSR-Safe Hierarchical `Direction`**: `[lkDirection]` provides an `LK_DIRECTION` signal token at the directive's element injector level (`providers: [{ provide: LK_DIRECTION, useFactory: ... }]`), reading an optional parent `LK_DIRECTION` or `DOCUMENT.documentElement.dir` (default `'ltr'`). `injectDirection()` returns `Signal<TextDirection>` safely in any context.
- **Reduced Motion**: `Skeleton` (`motion-safe:animate-pulse`) and `Spinner` (`motion-safe:animate-spin`) gate animation behind `motion-safe:` so `prefers-reduced-motion: reduce` disables motion automatically.
- **Invalid `AspectRatio`**: Sanitize `ratio` in a `computed()` signal (`ratio > 0 && Number.isFinite(ratio) ? ratio : 1`) before binding `style.aspect-ratio`.

### 3. Seam-Quality & Component API Map
Each component lives in its own folder under `projects/lk/src/lib/components/<name>/` with a clean `index.ts` barrel re-exported by `projects/lk/src/public-api.ts`:

| Component | Selectors | Pattern & Key Bindings |
|-----------|-----------|------------------------|
| **Button** | `button[lkButton], a[lkButton]` | Directive; `variant`, `size`, `disabled`, `class`; `data-slot="button"`, `data-variant`, `data-size` |
| **Button Group** | `lk-button-group`, `lk-button-group-text, [lkButtonGroupText]`, `lk-button-group-separator` | Component + Directive + Component; `role="group"`, `orientation`, `data-slot="button-group"` |
| **Badge** | `lk-badge, [lkBadge]` | Directive; `variant`, `class`; `data-slot="badge"`, `data-variant`; `[a&]:hover:*` anchor support |
| **Label** | `label[lkLabel]` | Directive; `class`; `data-slot="label"`, `select-none`, `peer-disabled` / `group-data-[disabled=true]` |
| **Separator** | `lk-separator` | Component; `orientation` (`horizontal` \| `vertical`), `decorative` (`true`), `class`; toggles `role="none"` vs `role="separator"` + `aria-orientation` |
| **Skeleton** | `lk-skeleton` | Component; `class`; `data-slot="skeleton"`, `aria-hidden="true"`, `motion-safe:animate-pulse` |
| **Spinner** | `lk-spinner` | Component; `ariaLabel` (`"Loading"`), `class`; `role="status"`, `Loader2` icon (`lucide-angular`) with `motion-safe:animate-spin` |
| **Kbd** | `kbd[lkKbd]`, `lk-kbd-group, [lkKbdGroup]` | Directives; `data-slot="kbd"` & `data-slot="kbd-group"`; tooltip-aware contrast classes |
| **Aspect Ratio** | `lk-aspect-ratio` | Component; `ratio` (default `1`), `class`; `data-slot="aspect-ratio"`, `[style.aspect-ratio]` |
| **Direction** | `[lkDirection]` | Directive + `LK_DIRECTION` token + `injectDirection()`; binds `[attr.dir]` |
| **Empty** | `lk-empty`, `lk-empty-header`, `lk-empty-media`, `lk-empty-title`, `lk-empty-description`, `lk-empty-content` | 6 host-styled components; `EmptyMedia` accepts `variant` (`default` \| `icon`) |
| **Item** | `lk-item-group`, `lk-item-separator`, `lk-item, [lkItem]`, `lk-item-media`, `lk-item-content`, `lk-item-title`, `lk-item-description`, `lk-item-actions`, `lk-item-header`, `lk-item-footer` | 10 sub-parts (`LkItem` supports `variant`: `default \| outline \| muted`, `size`: `default \| sm`; `LkItemMedia` supports `variant`: `default \| icon \| image`; `LkItemGroup` sets `role="list"`) |

---

## Accessibility Strategy (WCAG 2.2 AA — Standard Profile)

Grounded in `.agents/skills/a11y/SKILL.md`, `guide-buttons.md`, `guide-loading-skeleton.md`, and `guide-framework-mapping.md`:
1. **Native Semantics & No ARIA Soup**: Use native `<button>`, `<a>`, `<label>`, `<kbd>`, and `dir` without redundant roles. Use Angular `[attr.role]`, `[attr.aria-orientation]`, `[attr.aria-disabled]`, and `[attr.aria-label]` bindings.
2. **Focus Visibility**: All interactive primitives (`Button`, `a[lkBadge]`, `a[lkItem]`) retain `focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]` and never suppress `outline` without a visible ring.
3. **Loading & Decorative States**:
   - `Skeleton` sets `aria-hidden="true"` (silent scenery per `guide-loading-skeleton.md`) and `motion-safe:animate-pulse`.
   - `Spinner` sets `role="status"` and default `aria-label="Loading"` (overrideable) with `motion-safe:animate-spin`.
   - `Separator` defaults to `decorative = true` (`role="none"`), switching to `role="separator"` + `aria-orientation` when semantic (`decorative = false`).
4. **Contrast & Static Verification**:
   - Verify token pairs via `buddhi scripts contrast` / MCP `check_contrast`.
   - Run `buddhi scripts verify-a11y` via `terminal-runner` before delivery.
   - Perform `fresh-context` verification via an unprimed subagent and record release evidence in `REPORT.md` / `A11Y-DECISIONS.md` if pattern trade-offs arise.

---

## Project Structure

### Documentation (this feature)

```text
.buddhi/specs/002-stage-1-foundations-primitives/
├── spec.md              # Feature specification
├── plan.md              # This file (/spec-plan output)
└── tasks.md             # Task breakdown (/spec-tasks output — next step)
```

### Source Code (repository root)

```text
projects/lk/src/
├── public-api.ts                          # Re-export all 12 component barrels
└── lib/components/
    ├── aspect-ratio/
    │   ├── aspect-ratio.ts
    │   ├── aspect-ratio.spec.ts
    │   └── index.ts
    ├── badge/
    │   ├── badge.ts
    │   ├── badge.spec.ts
    │   └── index.ts
    ├── button/
    │   ├── button.ts
    │   ├── button.spec.ts
    │   └── index.ts
    ├── button-group/
    │   ├── button-group.ts
    │   ├── button-group.spec.ts
    │   └── index.ts
    ├── direction/
    │   ├── direction.ts
    │   ├── direction.spec.ts
    │   └── index.ts
    ├── empty/
    │   ├── empty.ts
    │   ├── empty.spec.ts
    │   └── index.ts
    ├── item/
    │   ├── item.ts
    │   ├── item.spec.ts
    │   └── index.ts
    ├── kbd/
    │   ├── kbd.ts
    │   ├── kbd.spec.ts
    │   └── index.ts
    ├── label/
    │   ├── label.ts
    │   ├── label.spec.ts
    │   └── index.ts
    ├── separator/
    │   ├── separator.ts
    │   ├── separator.spec.ts
    │   └── index.ts
    ├── skeleton/
    │   ├── skeleton.ts
    │   ├── skeleton.spec.ts
    │   └── index.ts
    └── spinner/
        ├── spinner.ts
        ├── spinner.spec.ts
        └── index.ts

projects/docs/src/app/docs/components/
├── ng-doc.category.ts                     # Category: "Components" (no stage numbers)
├── aspect-ratio/                          # ng-doc.page.ts, index.md, *-demo.component.ts
├── badge/
├── button/
├── button-group/
├── direction/
├── empty/
├── item/
├── kbd/
├── label/
├── separator/
├── skeleton/
└── spinner/
```

---

## Testing & Verification Plan

1. **Unit Tests (`ng test lk --watch=false`)**:
   - Host-component `TestBed` specs per primitive (mirroring `icon.spec.ts`):
     - `Button`: all 6 `variant`s, all 8 `size`s, `data-slot`/`data-variant`/`data-size`, `cn()` override, `a[lkButton]` disabled `aria-disabled` + click prevention.
     - `ButtonGroup`: `role="group"`, `horizontal` & `vertical` `data-orientation`, `LkButtonGroupText`, `LkButtonGroupSeparator`.
     - `Badge` & `Label`: all `Badge` variants, anchor hover classes, `Label` `for` association & `data-slot="label"`.
     - `Separator`: `decorative=true` (`role="none"`) vs `decorative=false` (`role="separator"`, `aria-orientation`).
     - `Skeleton` & `Spinner`: `aria-hidden="true"`, `motion-safe:*` classes, `role="status"` + custom `ariaLabel`.
     - `Kbd` & `AspectRatio`: `data-slot`, `aspect-ratio` style, invalid ratio (`0`, `-1`, `NaN`) fallback to `1`.
     - `Direction`: `dir` host attribute, nested override isolation, `injectDirection()` fallback to `'ltr'`.
     - `Empty` & `Item`: all 6 `Empty` slots + `EmptyMedia` variants; all 10 `Item` slots + `role="list"` + `Item`/`ItemMedia` variants & sizes.
2. **Build Verification**:
   - `ng build lk` (exit code 0, clean public API bundle)
   - `ng build docs` (exit code 0, all 12 NgDoc pages & demos compile)
3. **Accessibility Verification**:
   - `buddhi scripts verify-a11y` via `terminal-runner` (0 CRITICAL, 0 HIGH)
   - Unprimed subagent `fresh-context` review before final sign-off

---

## Complexity Tracking

> No `AGENTS.md` or `DESIGN.md` violations or extra dependencies introduced.
