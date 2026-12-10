---
keyword: IconsPage
---

`LkIcon` wraps `@lucide/angular` with `cva` size presets (`xs`, `sm`, `md`, `lg`, `xl`), `cn()` host class merging, and automatic WCAG 2.2 accessibility attributes.

## Live Demo

{{ NgDocActions.demo("IconDemoComponent") }}

## Accessibility Behavior

- **Decorative (default)**: When `label` is omitted or blank, `<lk-icon>` sets `aria-hidden="true"` so screen readers skip redundant iconography.
- **Meaningful standalone icon**: When a non-empty `[label]` is passed, `<lk-icon>` applies `role="img"` and `aria-label="..."` on the host element.
