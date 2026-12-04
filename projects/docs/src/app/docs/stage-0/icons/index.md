---
keyword: IconsPage
---

`LkIcon` wraps `lucide-angular` with `cva` size tokens (`xs`, `sm`, `md`, `lg`, `xl`), `cn()` host class merging, and WCAG-compliant accessibility defaults:
- **Decorative (default)**: When `label` is omitted, `lk-icon` sets `aria-hidden="true"`.
- **Meaningful**: When `label` is provided, `lk-icon` exposes `role="img"` and `aria-label`.

## Live Demo

{{ NgDocActions.demo("IconDemoComponent") }}
