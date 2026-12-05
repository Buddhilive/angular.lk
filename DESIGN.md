---
colors:
  background: "#ffffff"
  foreground: "#0a0a0a"
  card: "#ffffff"
  card-foreground: "#0a0a0a"
  popover: "#ffffff"
  popover-foreground: "#0a0a0a"
  primary: "#171717"
  primary-foreground: "#fafafa"
  secondary: "#f5f5f5"
  secondary-foreground: "#171717"
  muted: "#f5f5f5"
  muted-foreground: "#737373"
  accent: "#f5f5f5"
  accent-foreground: "#171717"
  destructive: "#e7000b"
  destructive-foreground: "#fafafa"
  border: "#e5e5e5"
  input: "#e5e5e5"
  ring: "#a1a1a1"
typography:
  sans: "Inter, ui-sans-serif, system-ui, sans-serif"
  mono: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
  base-size: "1rem"
  line-height: "1.5"
spacing:
  unit: "0.25rem"
  container-padding: "1.5rem"
rounded:
  sm: "calc(0.625rem - 4px)"
  md: "calc(0.625rem - 2px)"
  lg: "0.625rem"
  xl: "calc(0.625rem + 4px)"
elevation:
  surface: "none"
  overlay: "0 4px 12px rgb(0 0 0 / 0.08)"
---

# DESIGN.md — Angular Layout Kit (`angular.lk`)

## Overview
A crisp, utilitarian, editorial-grade component system ported from Shadcn UI v4 for Angular 22. Surfaces rely on hairline borders, restrained neutral `oklch` contrast, and disciplined typography rather than decorative gradients or heavy drop shadows.

## Colors
Semantic color tokens are defined in `projects/lk/src/styles/tokens.css` using `oklch` values (mirroring Shadcn `neutral` base theme) with automatic `.dark` mode overrides and `@theme inline` Tailwind v4 mappings. Every foreground/background pair must meet WCAG 2.2 AA contrast (4.5:1 for normal text, 3:1 for large text and UI components).

## Typography
- **Sans**: Clean geometric sans-serif (`Inter`, `system-ui`) for UI controls, labels, and documentation prose.
- **Monospace**: `JetBrains Mono` for code blocks, `<kbd>` shortcuts, and API signatures.
- **Measure**: Cap long-form documentation and helper text at `65ch` for readability.

## Layout
- **Spacing Grid**: `0.25rem` (`4px`) base unit; consistent `1rem`–`1.5rem` card and container padding.
- **Responsive Breakpoints**: Mobile-first layout using Tailwind v4 breakpoints and the `use-mobile` signal service (`768px` threshold).

## Elevation & Depth
- **Hairline Borders Over Shadows**: Cards, inputs, and panels are separated by `1px solid var(--border)` rather than blurry elevation shadows.
- **Top-Layer Overlays**: Native `<dialog>` and `[popover]` elements use the browser top-layer with subtle backdrop dimming (`--overlay`) and crisp border definition.

## Shapes
- **Unified Radius Scale**: Driven by `--radius: 0.625rem` (`10px`) with derived `--radius-sm`, `--radius-md`, `--radius-lg`, and `--radius-xl` tokens.
- **Style Presets**: Future theme presets (`vega`, `nova`, `maia`, `lyra`, `luma`, `mira`, `rhea`, `sera`) adjust radius and density without breaking semantic tokens.

## Components
- **Native-First Primitives**: Wrap native HTML elements (`<button>`, `<input>`, `<dialog>`, `<details>`, `<select>`, `<progress>`) with `lk` directives/components and `cva` variants; fall back to `@angular/cdk` only when native elements lack positioning or keyboard ergonomics.
- **Focus States**: Every interactive element must preserve an unbroken `:focus-visible` ring using `--ring` (`2px` outline with `2px` offset).

## Do's and Don'ts
- **Do** use semantic CSS variables (`bg-background`, `text-foreground`, `border-border`) so all themes and `.dark` mode work automatically.
- **Do** merge consumer classes via `cn(...)` (`clsx` + `tailwind-merge`) on host bindings.
- **Don't** hardcode hex/RGB colors, `ngClass`, or `ngStyle` inside `lk` components.
- **Don't** suppress `:focus-visible` outlines or omit `aria-*` / keyboard interactions on custom overlays.
