# Accessibility Decisions (`A11Y-DECISIONS.md`)

> Compliance Profile: **Standard (WCAG 2.2 AA / EN 301 549)**

## Stage 0 — Design Tokens & Contrast Pair Matrix

Measured via `check_contrast` (Standard AA: 4.5:1 normal text, 3.0:1 large text & UI components):

| Token Pair | Foreground | Background | Ratio | Threshold | Status | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `foreground` / `background` | `#0a0a0a` | `#ffffff` | 19.80:1 | 4.5:1 | PASS | Core light body text |
| `primary-foreground` / `primary` | `#fafafa` | `#171717` | 17.18:1 | 4.5:1 | PASS | Primary button / badge |
| `destructive` / `background` | `#e7000b` | `#ffffff` | 4.77:1 | 4.5:1 | PASS | Error / destructive text on light surface |
| `muted-foreground` / `muted` | `#737373` | `#f5f5f5` | 4.35:1 | 4.5:1 (normal) / 3.0:1 (large/UI) | NOTE | Upstream Shadcn v4 `neutral` token (`oklch(0.556 0 0)`). Passes 4.5:1 on `--background` (`#ffffff`); when rendering normal `< 18px` text inside `--muted` containers, prefer `--foreground` or darken muted text to >= 4.5:1. |

## Stage 0 — Icon Accessibility Pattern (`LkIcon`)

- **Decision**: Default `<lk-icon>` to decorative (`aria-hidden="true"`, `focusable="false"`) when `label()` is omitted or empty; automatically switch to `role="img"` and `[attr.aria-label]="label()"` when a non-empty `label()` is provided.
- **Rationale**: Prevents screen readers from announcing raw SVG glyphs next to adjacent text labels while enforcing explicit accessible names for standalone icon-only indicators.
