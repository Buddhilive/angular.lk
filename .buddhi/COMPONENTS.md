# Angular Layout Kit (`angular.lk`) — Component & Ecosystem Porting Plan

> Reference implementation: `.ref/ui` (Shadcn UI v4).  
> Target stack: **Angular 22** (`lk` library, selector prefix `lk`), **Tailwind CSS v4** (`oklch` CSS-first tokens), **`class-variance-authority` + `clsx` + `tailwind-merge`**, **`lucide-angular`**, and **Native HTML Elements First → `@angular/cdk` Fallback**.

## Architectural Principles

1. **Native HTML Elements First, `@angular/cdk` Fallback**:
   - Prefer browser-native elements and Web Platform APIs (`<dialog>`, `[popover]`, `<details>`/`<summary>`, `<select>`, `<progress>`, `<label>`, native `<button>`, `<input>`) wrapped with Angular 22 signal-based components/directives (`input()`, `output()`, `model()`, `computed()`, `host` bindings).
   - Fall back to `@angular/cdk` (`Overlay`, `A11y`/FocusTrap, `Portal`, `Listbox`, `Menu`) only where native elements lack positioning, keyboard navigation, or cross-browser styling control.
2. **Angular 22 Idioms**:
   - Standalone components/directives by default (do not set `standalone: true` or `OnPush` explicitly).
   - Signal Forms (`@angular/forms/signals`) and Reactive Forms (`ControlValueAccessor`) compatibility for all form controls.
   - Zero `ngClass` / `ngStyle` — use `class` / `style` bindings with `cn(...)` (`clsx` + `tailwind-merge`).
3. **NgDoc Documentation**:
   - Every component, block, hook, and theme token is documented in `projects/docs` using NgDoc (`ng-doc.page.ts` + `index.md` + live Angular demos + auto-generated TypeScript API docs).

---

## Stage 0 — Core Utilities, Tokens & Theme System
**Goal**: Establish the shared styling, class-merging, responsive, and multi-theme foundation mirroring `.ref/ui/apps/v4/registry/`.

- [x] **0.1 `cn()` & `cva` Utilities** (`projects/lk/src/lib/utils/cn.ts`) — `clsx` + `tailwind-merge` helper mirroring `.ref/ui/apps/v4/registry/new-york-v4/lib/utils.ts`.
- [x] **0.2 Responsive Signal Service** (`use-mobile`) — `BreakpointObserver` / `matchMedia` signal service mirroring `.ref/ui/apps/v4/registry/new-york-v4/hooks/use-mobile.ts`.
- [x] **0.3 CSS-First Design Tokens & Base Colors** — Port `oklch` light/dark CSS variables and `@theme inline` mappings from `.ref/ui/apps/v4/registry/themes.ts` & `base-colors.ts` (`neutral`, `stone`, `zinc`, `gray`, `slate`, plus accent themes).
- [x] **0.4 Style Presets** — Support Shadcn v4 style presets (`vega`, `nova`, `maia`, `lyra`, `luma`, `mira`, `rhea`, `sera`) from `.ref/ui/apps/v4/registry/styles.tsx`.
- [x] **0.5 Fonts & Icon Adapter** — Font token presets (`fonts.ts`) and `lucide-angular` icon wrapper conventions.

---

## Stage 1 — Foundations & Primitives (12 Components)
**Goal**: Ship zero-overlay, pure CSS/native HTML building blocks used by all higher-level components.

| # | Component | Selector / Directive | Primitive Strategy | Shadcn Reference |
|---|-----------|----------------------|--------------------|------------------|
| 1 | **Button** | `button[lkButton]`, `a[lkButton]` | Native `<button>` / `<a>` + `cva` | `ui/button.tsx` |
| 2 | **Button Group** | `lk-button-group` | Native `role="group"` + flex/border | `ui/button-group.tsx` |
| 3 | **Badge** | `lk-badge`, `[lkBadge]` | Native `<span>` / `<a>` + `cva` | `ui/badge.tsx` |
| 4 | **Label** | `label[lkLabel]` | Native `<label>` | `ui/label.tsx` |
| 5 | **Separator** | `lk-separator` | Native `<hr>` / `role="separator"` | `ui/separator.tsx` |
| 6 | **Skeleton** | `lk-skeleton` | Native `<div>` + `animate-pulse` | `ui/skeleton.tsx` |
| 7 | **Spinner** | `lk-spinner` | Native SVG + `role="status"` | `ui/spinner.tsx` |
| 8 | **Kbd** | `kbd[lkKbd]` | Native `<kbd>` | `ui/kbd.tsx` |
| 9 | **Aspect Ratio** | `lk-aspect-ratio` | Native CSS `aspect-ratio` | `ui/aspect-ratio.tsx` |
| 10 | **Direction** | `[lkDirection]` | Native `dir` attribute + signal service | `ui/direction.tsx` |
| 11 | **Empty** | `lk-empty` | Native semantic container | `ui/empty.tsx` |
| 12 | **Item** | `lk-item` | Native list/row layout primitive | `ui/item.tsx` |

---

## Stage 2 — Form Controls & Inputs (14 Components)
**Goal**: Complete form ecosystem supporting Signal Forms (`@angular/forms/signals`) and Reactive Forms (`ControlValueAccessor`).

| # | Component | Primitive Strategy | Notes | Shadcn Reference |
|---|-----------|--------------------|-------|------------------|
| 13 | **Input** | Native `<input>` | Directive `input[lkInput]` | `ui/input.tsx` |
| 14 | **Input Group** | Native `<input>` + addon slots | Prefix/suffix/button composition | `ui/input-group.tsx` |
| 15 | **Input OTP** | Native `<input>` slots + keyboard/paste | Signal-based digit slots | `ui/input-otp.tsx` |
| 16 | **Textarea** | Native `<textarea>` | Auto-resize optional | `ui/textarea.tsx` |
| 17 | **Checkbox** | Native `<input type="checkbox">` | Custom visual indicator + indeterminate | `ui/checkbox.tsx` |
| 18 | **Radio Group** | Native `<input type="radio">` / `role="radiogroup"` | Signal `model()` value | `ui/radio-group.tsx` |
| 19 | **Switch** | Native `<button role="switch">` / `<input type="checkbox">` | `aria-checked` + signal `model()` | `ui/switch.tsx` |
| 20 | **Native Select** | Native `<select>` | Styled wrapper `select[lkNativeSelect]` | `ui/native-select.tsx` |
| 21 | **Select** | `@angular/cdk/overlay` + `@angular/cdk/listbox` | Fallback to CDK for custom dropdown | `ui/select.tsx` |
| 22 | **Slider** | Native `<input type="range">` (single) / CDK pointer (multi-thumb) | Dual-thumb fallback | `ui/slider.tsx` |
| 23 | **Toggle** | Native `<button [attr.aria-pressed]>` | `cva` variants | `ui/toggle.tsx` |
| 24 | **Toggle Group** | Native `<button>` group + roving tabindex | Single/multiple selection | `ui/toggle-group.tsx` |
| 25 | **Field** | Native `<fieldset>` / `<label>` / error/hint slots | Accessible `aria-describedby` wiring | `ui/field.tsx` |
| 26 | **Form** | Signal Forms & Reactive Forms bridge directives | Validation message helpers | `ui/form.tsx` |

---

## Stage 3 — Feedback & Overlays (10 Components)
**Goal**: Modals, popovers, notifications, and progress indicators prioritizing `<dialog>`, `[popover]`, and `<progress>`, with `@angular/cdk` fallback for anchored positioning.

| # | Component | Primitive Strategy | Notes | Shadcn Reference |
|---|-----------|--------------------|-------|------------------|
| 27 | **Alert** | Native `<div role="alert">` | Variants (`default`, `destructive`) | `ui/alert.tsx` |
| 28 | **Progress** | Native `<progress>` | Styled track + indicator | `ui/progress.tsx` |
| 29 | **Dialog** | **Native `<dialog>`** (`showModal()` / `close()`) | Top-layer, native backdrop & `ESC` | `ui/dialog.tsx` |
| 30 | **Alert Dialog** | **Native `<dialog>`** (`role="alertdialog"`) | Non-backdrop-dismissible confirmation | `ui/alert-dialog.tsx` |
| 31 | **Sheet** | **Native `<dialog>`** (side-anchored) | Top/right/bottom/left slide variants | `ui/sheet.tsx` |
| 32 | **Drawer** | **Native `<dialog>`** + pointer drag gestures | Mobile-friendly bottom/side drawer | `ui/drawer.tsx` |
| 33 | **Popover** | **Native `[popover]` + CSS Anchor** / `@angular/cdk/overlay` fallback | Fallback where anchor positioning is needed | `ui/popover.tsx` |
| 34 | **Tooltip** | `@angular/cdk/overlay` (or `[popover="hint"]` where supported) | Hover/focus delay + arrow | `ui/tooltip.tsx` |
| 35 | **Hover Card** | `@angular/cdk/overlay` | Delayed hover/focus preview card | `ui/hover-card.tsx` |
| 36 | **Sonner (Toast)** | Signal Toast Service + `[popover="manual"]` / `@angular/cdk/overlay` | Stacking, swipe-to-dismiss, actions | `ui/sonner.tsx` |

---

## Stage 4 — Navigation & Layout (12 Components)
**Goal**: Disclosure, menus, tabs, and application shell layout primitives.

| # | Component | Primitive Strategy | Notes | Shadcn Reference |
|---|-----------|--------------------|-------|------------------|
| 37 | **Accordion** | **Native `<details>` / `<summary>`** (`[name]` for single-open) | Animated height + ARIA | `ui/accordion.tsx` |
| 38 | **Collapsible** | **Native `<details>` / `<summary>`** | Controlled open `model()` | `ui/collapsible.tsx` |
| 39 | **Tabs** | Native `<button role="tab">` + `role="tabpanel"` + roving tabindex | Horizontal/vertical | `ui/tabs.tsx` |
| 40 | **Breadcrumb** | Native `<nav aria-label="breadcrumb">` + `<ol>` | Ellipsis collapse support | `ui/breadcrumb.tsx` |
| 41 | **Pagination** | Native `<nav aria-label="pagination">` | RouterLink + click support | `ui/pagination.tsx` |
| 42 | **Dropdown Menu** | `@angular/cdk/menu` + `@angular/cdk/overlay` | Submenus, checkbox/radio items | `ui/dropdown-menu.tsx` |
| 43 | **Context Menu** | `@angular/cdk/menu` + `@angular/cdk/overlay` | Right-click / long-press trigger | `ui/context-menu.tsx` |
| 44 | **Menubar** | `@angular/cdk/menu` | Horizontal menu bar | `ui/menubar.tsx` |
| 45 | **Navigation Menu** | `@angular/cdk/overlay` + roving focus | Viewport-animated mega-menu | `ui/navigation-menu.tsx` |
| 46 | **Scroll Area** | Native `overflow: auto` + custom scrollbar styling | Horizontal/vertical scrollbars | `ui/scroll-area.tsx` |
| 47 | **Resizable** | Pointer/keyboard drag handle directives | Panel group + percentage signals | `ui/resizable.tsx` |
| 48 | **Sidebar** | `use-mobile` + `Sheet` (`<dialog>`) + collapsible rail | Persistent cookie/storage state | `ui/sidebar.tsx` |

---

## Stage 5 — Data Display & Composite (8 Components + Charts)
**Goal**: Rich data presentation, date picking, command palette, and charting.

| # | Component | Primitive Strategy | Notes | Shadcn Reference |
|---|-----------|--------------------|-------|------------------|
| 49 | **Avatar** *(done)* | Native `<img>` + signal fallback | `sm`/`default`/`lg`, badge, group | `ui/avatar.tsx` |
| 50 | **Card** *(done)* | Native semantic container | Header grid + `LkCardAction` slot | `ui/card.tsx` |
| 51 | **Table** *(done)* | Native `<table>` | Responsive overflow wrapper + caption | `ui/table.tsx` |
| 52 | **Calendar** *(done)* | Native `<table role="grid">` + signal date math | Single, multiple, range, multi-month | `ui/calendar.tsx` |
| 53 | **Combobox** *(done)* | `@angular/cdk/overlay` + `role="listbox"` | Filterable single & multi-select | `ui/combobox.tsx` |
| 54 | **Command** *(done)* | `LkDialog` (`<dialog>`) + `role="listbox"` | Command palette (`⌘K` / `Ctrl+K`) | `ui/command.tsx` |
| 55 | **Carousel** *(done)* | Native CSS scroll-snap + signal controller | Prev/next, dots, `[inert]` slides | `ui/carousel.tsx` |
| 56 | **Chart** *(done)* | Apache ECharts (`echarts/core`) + CSS-token theme | 71 variants in NgDoc Data Visualization | `ui/chart.tsx` |

---

## Stage 6 — AI / Chat UI Primitives (5 Components)
**Goal**: Mirror Shadcn v4's AI/Chat UI primitives (`apps/v4/registry/new-york-v4/ui/`).

| # | Component | Primitive Strategy | Shadcn Reference |
|---|-----------|--------------------|------------------|
| 57 | **Attachment** *(done)* | Native `<button>` / file preview chip | `ui/attachment.tsx` |
| 58 | **Bubble** *(done)* | Native semantic message container | `ui/bubble.tsx` |
| 59 | **Marker** *(done)* | Native inline/status marker | `ui/marker.tsx` |
| 60 | **Message** *(done)* | Compound message + avatar + actions | `ui/message.tsx` |
| 61 | **Message Scroller** *(done)* | `ResizeObserver` / `MutationObserver` auto-scroll container | `ui/message-scroller.tsx` |

*(Total: 61 UI components + `chart` 71 variants = full parity with `.ref/ui/apps/v4/registry/new-york-v4/ui/`.)*

---

## Stage 7 — Blocks & NgDoc Showcase Examples
**Goal**: Port Shadcn's pre-built page blocks and live examples into `projects/docs` (NgDoc) and `projects/lk` registry.

- [x] **7.1 Authentication Blocks** (`login-01`..`login-05`, `signup-01`..`signup-05` — 10 blocks)
- [x] **7.2 Sidebar & Dashboard Blocks** (`sidebar-01`..`sidebar-16`, `dashboard-01` — 17 blocks)
- [x] **7.3 NgDoc Live Examples** — Port the ~244 component examples from `.ref/ui/apps/v4/registry/new-york-v4/examples/` into NgDoc demo components.

---

## Stage 8 — Registry & Shadcn-Style CLI (`packages/cli`)
**Goal**: Deliver the full copy-paste & registry experience mirroring `.ref/ui/packages/shadcn` and `.ref/ui/packages/registry`.

- [x] **8.1 Registry Schema & Builder** (`packages/registry` equivalent): Define `registry.json` & item schema for Angular components, styles, themes, blocks, and dependencies.
- [x] **8.2 CLI Commands** (`packages/cli`):
  - `init` — Detect Angular workspace, configure `components.json`, install Tailwind v4 tokens & `cn()` helper.
  - `add <component...>` — Fetch/copy component source into the user's Angular project, resolve `lk` & npm dependencies.
  - `diff` — Compare local components against upstream registry.
  - `build` — Compile custom component registries.
- [x] **8.3 MCP Server Integration** — Expose registry search/add tools for AI coding agents (mirroring `packages/shadcn/src/mcp/`).
