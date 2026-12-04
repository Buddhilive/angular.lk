# Implementation Plan: Stage 0 — Core Utilities, Tokens & Theme System

**Branch**: `001-stage-0-core` | **Date**: 2026-12-04 | **Spec**: [spec.md](file:///c:/DevDojo/Buddhi/angular.lk/.buddhi/specs/001-stage-0-core/spec.md)

**Input**: Feature specification from `.buddhi/specs/001-stage-0-core/spec.md`

## Summary

Establish the foundational utilities, responsive signal service, CSS-first multi-theme token system, style/font presets, icon wrapper, and NgDoc showcase for `angular.lk` (`lk`):
- **Utilities (`0.1`)**: Export `cn(...inputs)` (`clsx` + `tailwind-merge`) and re-export `cva` / `VariantProps` from `class-variance-authority`.
- **Responsive Signal Service (`0.2`)**: Injectable `MobileService` (plus `injectIsMobile()` / `useMobile()` helper) using `window.matchMedia` + `DestroyRef`, SSR-safe via `isPlatformBrowser(PLATFORM_ID)`, defaulting to `768px`.
- **CSS-First Tokens & Runtime Theme System (`0.3`–`0.5`)**: Modular Tailwind v4 stylesheets using pure CSS attribute selectors (`:root`, `.dark`, `[data-theme="..."]`, `[data-style="..."]`) covering all 24 Shadcn v4 themes from `.ref/ui/apps/v4/registry/themes.ts` (7 base + 17 accent), all 8 style presets (`vega`, `nova`, `maia`, `lyra`, `luma`, `mira`, `rhea`, `sera`), and font variable presets (`--font-sans`, `--font-mono`, `--font-serif`, `--font-heading`), paired with a signal-based `ThemeService` and `provideLkTheme(...)` provider helper.
- **Icon Adapter (`0.5`)**: Lightweight `LkIcon` component wrapping `lucide-angular` with `cva` sizing, `cn()` class merging, and strict decorative (`aria-hidden="true"`) vs. meaningful (`role="img"` + `aria-label`) accessibility semantics.
- **NgDoc Showcase**: Interactive Stage 0 documentation pages in `projects/docs` with a live theme, color-mode, style-preset, and font switcher.

## Technical Context

**Language/Version**: TypeScript ~6.0.2, Angular 22 (`^22.3.0`)
**Primary Dependencies**: `@angular/core`, `@angular/common`, `@angular/cdk` (`^22.3.2`), `class-variance-authority` (`^0.7.1`), `clsx` (`^2.1.1`), `tailwind-merge` (`^3.7.3`), `lucide-angular` (`^1.0.0`), `tailwindcss` (`^4.3.5`), `@ng-doc/*` (`22.2.1`)
**Storage**: Optional browser `localStorage` persistence in `ThemeService` (with `SecurityError` / `QuotaExceededError` / SSR graceful fallback to in-memory signals)
**Testing**: Vitest (`^5.0.0`) + `jsdom` via `@angular/build:unit-test` (`ng test lk --watch=false`)
**Target Platform**: Modern browsers (Web Platform APIs: `matchMedia`, CSS `oklch`, CSS custom properties) + Angular SSR
**Project Type**: Angular multi-project workspace (`projects/lk` library + `projects/docs` NgDoc application)
**Performance Goals**: Zero JS style-recalculation loops on theme/style switches (pure CSS attribute selectors); single-pass signal updates
**Constraints**: Zero `ngClass`/`ngStyle`; standalone & `OnPush` by default (never specified explicitly); `ng build lk` must precede `ng build docs` since `tsconfig.json` maps `"lk": ["./dist/lk"]`
**Scale/Scope**: 24 themes (light & dark), 8 style presets, font definition registry from `.ref/ui/apps/v4/lib/font-definitions.ts`, 4–5 NgDoc Stage 0 pages

## AGENTS.md & DESIGN.md Compliance Check

*GATE: Passed before implementation; re-verify after Stage 0 completion.*

- [x] **Project build & test commands adhered to**: Uses `ng build lk`, `ng test lk --watch=false`, `ng build docs` (no custom build runners).
- [x] **Architectural constraints respected**: Angular 22 standalone/OnPush defaults (omitted from decorators), `input()`, `computed()`, `effect()`, `inject()`, `DestroyRef`, `host` bindings, native control flow (`@if`, `@for`), zero `ngClass`/`ngStyle`.
- [x] **No unapproved external dependencies introduced**: All required packages (`class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-angular`, `@angular/cdk`, `tailwindcss`) are already installed in `package.json`.
- [x] **DESIGN.md alignment**: Preserves `oklch` tokens, hairline `--border` separation, `--radius` scale, `--ring` focus indicators, and WCAG 2.2 AA contrast targets.

## Architectural Trade-offs (3 Lenses)

1. **Fewest-Slices**: Deliver in 4 clean slices matching user story priorities:
   - Slice 1 (P1): `cn()` & `cva` utilities + unit tests.
   - Slice 2 (P2): `MobileService` (`use-mobile`) + unit tests.
   - Slice 3 (P2–P3): CSS tokens/themes/presets/fonts + `ThemeService` + `LkIcon` + unit tests.
   - Slice 4 (P3): `projects/docs` NgDoc pages + live interactive Stage 0 switcher.
2. **Risk-First**:
   - *SSR & Restricted Storage*: Guard `DOCUMENT`, `isPlatformBrowser(PLATFORM_ID)`, `window.matchMedia`, and `try/catch` around `localStorage` in both `MobileService` and `ThemeService`.
   - *Tailwind v4 Cascade*: Keep `@theme inline` mappings in `tokens.css` referencing `var(--*)` so `[data-theme="..."]` and `.dark` overrides cascade cleanly without duplicating `@theme` blocks.
   - *WCAG 2.2 AA Contrast*: Run `check_contrast` / `buddhi scripts contrast` on semantic foreground/background pairs across light/dark modes before finalizing tokens; log any upstream Shadcn accent nuances in `A11Y-DECISIONS.md` or `EXCEPTIONS.md`.
3. **Seam-Quality**:
   - Export all public utilities, services, types, and components from `projects/lk/src/public-api.ts`.
   - Separate CSS into composable files (`tokens.css`, `themes.css`, `presets.css`, `index.css`) so consumers can import `index.css` for everything or only `tokens.css` for the default `neutral` theme.

## Accessibility Strategy

- **Compliance Profile**: **Standard (AA)** (WCAG 2.2 AA / EN 301 549).
- **Color & Contrast**: Verify all semantic pairs (`foreground`/`background`, `card-foreground`/`card`, `popover-foreground`/`popover`, `primary-foreground`/`primary`, `secondary-foreground`/`secondary`, `muted-foreground`/`muted`, `accent-foreground`/`accent`, `destructive`/`background`, `sidebar-foreground`/`sidebar`) in light and dark modes via `buddhi scripts contrast` / `check_contrast` (>= 4.5:1 normal text, >= 3:1 large text and UI borders/rings). Record results in `A11Y-DECISIONS.md` (and `EXCEPTIONS.md` if any upstream Shadcn accent token intentionally deviates).
- **Focus Indicators**: Preserve `:focus-visible` outlines (`>= 2px` solid `--ring` with `2px` offset) in base/preset styles; never suppress outlines.
- **Icon Semantics (`LkIcon`)**: Default to `aria-hidden="true"` and `focusable="false"` when `label()` is empty/unset; automatically set `role="img"` and `[attr.aria-label]="label()"` when a non-empty `label()` is provided.
- **Docs Switcher Operability**: Use native `<button>` and `<select>`/`<label>` controls with `aria-pressed` / `aria-label` and `prefers-reduced-motion: reduce` support.
- **Verification Gate**: Run `buddhi scripts verify-a11y` via `terminal-runner`, record evidence in `REPORT.md`, and run an unprimed subagent check per `a11y` Rule 18.

## Project Structure

### Documentation (this feature)

```text
.buddhi/specs/001-stage-0-core/
├── spec.md              # Feature specification (/specify)
├── plan.md              # This file (/spec-plan)
└── tasks.md             # Task breakdown (/spec-tasks — next step)
```

### Source Code (repository root)

```text
projects/lk/
├── package.json                         # Add ./styles/* exports if needed
└── src/
    ├── public-api.ts                    # Barrel exports for Stage 0 APIs
    ├── styles/
    │   ├── tokens.css                   # Base neutral :root / .dark oklch tokens + @theme inline
    │   ├── themes.css                   # [data-theme="..."] & [data-theme="..."].dark for all 24 themes
    │   ├── presets.css                  # [data-style="..."] for all 8 style presets + focus/motion defaults
    │   └── index.css                    # Composed entrypoint (@import tokens, themes, presets)
    └── lib/
        ├── utils/
        │   ├── cn.ts                    # cn() helper (clsx + tailwind-merge) + cva/VariantProps re-export
        │   └── cn.spec.ts               # Unit tests for cn() and cva composition
        ├── services/
        │   ├── mobile.service.ts        # MobileService + injectIsMobile() (768px default, SSR-safe)
        │   ├── mobile.service.spec.ts   # Unit tests (matchMedia mock, resize, DestroyRef, SSR)
        │   ├── theme.service.ts         # ThemeService + provideLkTheme() (mode, theme, style, fonts)
        │   └── theme.service.spec.ts    # Unit tests (light/dark/system, storage fallback, SSR)
        ├── tokens/
        │   ├── themes.ts                # Typed ThemeDefinition metadata (24 Shadcn v4 themes)
        │   ├── styles.ts                # Typed StylePreset metadata (8 Shadcn v4 styles)
        │   └── fonts.ts                 # Typed FontDefinition metadata (body & heading fonts)
        └── components/
            └── icon/
                ├── icon.ts              # LkIcon component wrapping lucide-angular + cva + a11y
                └── icon.spec.ts         # Unit tests (decorative vs labeled semantics, sizes, cn)

projects/docs/src/
├── styles.css                           # Import lk/styles/index.css (or ../../lk/src/styles/index.css)
└── app/docs/
    └── stage-0/                         # NgDoc category + pages for Stage 0
        ├── ng-doc.category.ts           # "Foundations" / "Stage 0" category
        ├── utilities/                   # cn() & cva page + demo
        ├── responsive/                  # MobileService page + live viewport demo
        ├── theming/                     # Tokens, Themes & Style Presets + live interactive switcher
        └── icons/                       # LkIcon page + decorative/labeled demo
```

**Structure Decision**: Keep all reusable library code inside `projects/lk/src/lib/` grouped by concern (`utils/`, `services/`, `tokens/`, `components/icon/`) and modular CSS under `projects/lk/src/styles/`, while keeping all interactive documentation and live switchers in `projects/docs/src/app/docs/`.

## Complexity Tracking

No `AGENTS.md` or `DESIGN.md` violations or unapproved trade-offs required.
