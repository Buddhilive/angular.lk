# Implementation Plan: Stage 6 — AI / Chat UI Primitives

**Branch**: `007-stage-6-chat-primitives` | **Date**: 2026-12-05 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `.buddhi/specs/007-stage-6-chat-primitives/spec.md`

## Summary

Port the 5 Stage 6 AI / Chat UI primitives from Shadcn UI v4 (`.ref/ui/apps/v4/registry/new-york-v4/ui/` and `@shadcn/react/message-scroller`) to Angular 22 in `projects/lk`, add supporting CSS utilities (`shimmer`, `scroll-fade-x`, `scroll-fade-b`, `scrollbar-*`) to `projects/lk/src/styles/tokens.css`, write `TestBed`/Vitest unit tests (`*.spec.ts`) for each primitive, and document all 5 components with live demos in `projects/docs` (NgDoc).

- **Pure Styling / Layout Primitives** (`Message`, `Bubble`, `Marker`, `Attachment`): Implemented as standalone Angular 22 directives (`lk-*` element + `[lk*]` attribute selectors) using `input()`, `computed()`, `cva()`, `cn()`, `data-slot` / `data-*` attributes, and `host` bindings—matching `LkCard` and `LkButton`.
- **Interactive Scroll Primitive** (`MessageScroller`): Implemented with an injectable signal-based `LkMessageScrollerController` (full Shadcn parity: `autoScroll`, `defaultScrollPosition` `'start' | 'end' | 'last-anchor'`, `scrollAnchor` items with dynamic spacer, `preserveScrollOnPrepend`, `scrollToEnd` / `scrollToStart` / `scrollToMessage`, `scrollable` and `visibility` signals) using `ResizeObserver`, `MutationObserver`, `IntersectionObserver`, and `afterNextRender` / `isPlatformBrowser` SSR guards.

## Technical Context

**Language/Version**: TypeScript / Angular 22 (standalone & `OnPush` by default, signal APIs)  
**Primary Dependencies**: `@angular/core`, `@angular/common` (`isPlatformBrowser`), `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-angular` (`ArrowDownIcon`)  
**Storage**: N/A (ephemeral DOM/signal state only)  
**Testing**: Angular `TestBed` + Vitest (`jsdom`) via `ng test lk --watch=false`  
**Target Platform**: Modern evergreen browsers + Angular SSR (`projects/docs` prerender/build)  
**Project Type**: Component library (`projects/lk`) + NgDoc documentation app (`projects/docs`)  
**Performance Goals**: Coalesced `requestAnimationFrame` scroll/state commits in `LkMessageScroller` to avoid layout thrashing during high-frequency AI token streaming; `[content-visibility:auto]` and `[contain-intrinsic-size:auto_10rem]` on `LkMessageScrollerItem`  
**Constraints**: Zero `ngClass` / `ngStyle`; zero hardcoded hex/RGB colors; `prefers-reduced-motion: reduce` support; SSR-safe observer setup  
**Scale/Scope**: 5 component families (27 exported directives/components/controllers), 1 stylesheet update (`tokens.css`), 5 unit test suites, 5 NgDoc documentation pages

## AGENTS.md & DESIGN.md Compliance Check

- [x] **Project build & test commands adhered to**: `ng build lk`, `ng test lk --watch=false`, `ng build docs`
- [x] **Architectural constraints respected**: Native HTML elements first (`<button>`, `<div>`, `<span>`), Angular 22 signals (`input()`, `computed()`, `signal()`, `inject()`), `host` bindings, `cn()` + `cva()`, zero `ngClass`/`ngStyle`, standalone & `OnPush` defaults omitted
- [x] **No unapproved external dependencies introduced**: Uses existing workspace dependencies only (`lucide-angular`, `cva`, `clsx`, `tailwind-merge`)
- [x] **DESIGN.md tokens & contrast**: All colors use semantic CSS variables (`--primary`, `--secondary`, `--muted`, `--destructive`, `--card`, `--border`, `--ring`) and `oklch` relative color syntax (`oklch(from var(--primary) ...)`) from `tokens.css`

## Architectural Lenses Evaluation

1. **Fewest-Slices**: `Message` + `Bubble` (P1) ship as pure CSS/attribute-driven directives with zero service dependencies, delivering an immediately usable conversation thread. `Marker` (P4) and `Attachment` (P3) follow the exact same directive pattern (with `AttachmentAction` reusing `LkButton`). `MessageScroller` (P2) isolates all DOM observer complexity into one self-contained directory.
2. **Risk-First**: The highest-risk area is `LkMessageScroller` (infinite scroll loops, user-intent vs. programmatic scroll race conditions, `jsdom` missing `ResizeObserver`/`IntersectionObserver`, and SSR `window`/`document` access). De-risked by separating pure geometry helpers (`message-scroller-geometry.ts`) from the browser-guarded `LkMessageScrollerController`, coalescing state updates on `requestAnimationFrame`, and suppressing intent detection during `settling-jump` mode.
3. **Seam-Quality**: `LkMessageScrollerController` is provided on `LkMessageScroller` (or optional external `LkMessageScrollerProvider`) and injected by `Viewport`, `Content`, `Item`, and `Button`—exposing clean readonly signals (`scrollable()`, `visibility()`, `isAutoScrolling()`) and command methods (`scrollToEnd()`, `scrollToStart()`, `scrollToMessage()`) without leaking raw DOM refs or observer internals.

## Accessibility Strategy (WCAG 2.2 AA)

- **Keyboard Operability**:
  - `LkAttachmentTrigger` (`button[lkAttachmentTrigger]` / `[lkAttachmentTrigger]`): Native `<button type="button">` with `:focus-visible` ring (`focus-visible:ring-1 focus-visible:ring-ring/50` via `focus-within` on `LkAttachment`).
  - `LkAttachmentAction` (`button[lkAttachmentAction]`): Composes `LkButton` (`variant="ghost"`, `size="icon-xs"`) at `z-20` above `LkAttachmentTrigger` (`z-10`) so keyboard `Tab` and pointer clicks hit action buttons cleanly without triggering the card overlay.
  - `LkMessageScrollerButton` (`button[lkMessageScrollerButton]`): Composes `LkButton` (`variant="secondary"`, `size="icon-sm"`), includes `<span class="sr-only">` ("Scroll to end" / "Scroll to start"), sets `tabindex="-1"` / `aria-hidden="true"` (or `disabled` / `pointer-events-none`) when `data-active="false"` so hidden scroll buttons are not reached by `Tab`.
  - Interactive `LkBubbleContent` (`button[lkBubbleContent]`, `a[lkBubbleContent]`): Preserves `:focus-visible` ring (`focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50`).
- **Screen-Reader Semantics**:
  - `LkMarkerIcon`: Sets `aria-hidden="true"` on host so decorative icons do not pollute announcements.
  - `LkMessageScroller`: Supports consumer `role="log"` / `aria-live="polite"` on `LkMessageScrollerContent` or `LkMessageScrollerViewport` in docs/examples without forcing it if a consumer uses static history.
- **Contrast & Reduced Motion**:
  - Verify `Bubble` (`tinted`, `destructive`), `Attachment` (`error`, `muted-foreground`), and `Marker` (`muted-foreground`) against `DESIGN.md` tokens via `check_contrast` / `buddhi scripts contrast` in both light and dark modes.
  - Guard `.shimmer` keyframe animation, `.scroll-fade-*`, and smooth scroll behavior with `@media (prefers-reduced-motion: reduce)`.
- **Governance**: Record `LkMessageScroller` and `LkAttachmentTrigger`/`LkAttachmentAction` layering decisions in `A11Y-DECISIONS.md` and run `buddhi scripts verify-a11y` before completion.

## Component & Module Design

### 1. CSS Utilities (`projects/lk/src/styles/tokens.css`)
- `.shimmer`: Subtle animated gradient text/background sweep (`background-size: 200% 100%`) for `uploading` / `processing` `AttachmentTitle`, disabled under `prefers-reduced-motion: reduce`.
- `.scroll-fade-x`: Horizontal edge mask (`mask-image: linear-gradient(...)`) for `AttachmentGroup`.
- `.scroll-fade-b`: Bottom edge mask for `MessageScrollerViewport`.
- `.scrollbar-none`, `.scrollbar-thin`, `.scrollbar-gutter-stable`: Cross-browser (`scrollbar-width`, `scrollbar-gutter`, `::-webkit-scrollbar`) utilities.

### 2. Message (`projects/lk/src/lib/components/message/message.ts`)
- `LkMessageGroup` (`lk-message-group, [lkMessageGroup]`, `data-slot="message-group"`)
- `LkMessage` (`lk-message, [lkMessage]`, `data-slot="message"`, `[attr.data-align]="align()"`, `align: 'start' | 'end' = 'start'`)
- `LkMessageAvatar` (`lk-message-avatar, [lkMessageAvatar]`, `data-slot="message-avatar"`)
- `LkMessageContent` (`lk-message-content, [lkMessageContent]`, `data-slot="message-content"`)
- `LkMessageHeader` (`lk-message-header, [lkMessageHeader]`, `data-slot="message-header"`)
- `LkMessageFooter` (`lk-message-footer, [lkMessageFooter]`, `data-slot="message-footer"`)

### 3. Bubble (`projects/lk/src/lib/components/bubble/bubble.ts`)
- `LkBubbleGroup` (`lk-bubble-group, [lkBubbleGroup]`, `data-slot="bubble-group"`)
- `LkBubble` (`lk-bubble, [lkBubble]`, `data-slot="bubble"`, `variant`: `'default' | 'secondary' | 'muted' | 'tinted' | 'outline' | 'ghost' | 'destructive'`, `align`: `'start' | 'end'`)
- `LkBubbleContent` (`lk-bubble-content, [lkBubbleContent]`, `data-slot="bubble-content"`)
- `LkBubbleReactions` (`lk-bubble-reactions, [lkBubbleReactions]`, `data-slot="bubble-reactions"`, `side`: `'top' | 'bottom'`, `align`: `'start' | 'end'`)

### 4. Marker (`projects/lk/src/lib/components/marker/marker.ts`)
- `LkMarker` (`lk-marker, [lkMarker]`, `data-slot="marker"`, `variant`: `'default' | 'separator' | 'border'`)
- `LkMarkerIcon` (`lk-marker-icon, [lkMarkerIcon]`, `data-slot="marker-icon"`, `aria-hidden="true"`)
- `LkMarkerContent` (`lk-marker-content, [lkMarkerContent]`, `data-slot="marker-content"`)

### 5. Attachment (`projects/lk/src/lib/components/attachment/attachment.ts`)
- `LkAttachmentGroup` (`lk-attachment-group, [lkAttachmentGroup]`, `data-slot="attachment-group"`)
- `LkAttachment` (`lk-attachment, [lkAttachment]`, `data-slot="attachment"`, `state`: `'idle' | 'uploading' | 'processing' | 'error' | 'done'`, `size`: `'default' | 'sm' | 'xs'`, `orientation`: `'horizontal' | 'vertical'`)
- `LkAttachmentMedia` (`lk-attachment-media, [lkAttachmentMedia]`, `data-slot="attachment-media"`, `variant`: `'icon' | 'image'`)
- `LkAttachmentContent` (`lk-attachment-content, [lkAttachmentContent]`, `data-slot="attachment-content"`)
- `LkAttachmentTitle` (`lk-attachment-title, [lkAttachmentTitle]`, `data-slot="attachment-title"`)
- `LkAttachmentDescription` (`lk-attachment-description, [lkAttachmentDescription]`, `data-slot="attachment-description"`)
- `LkAttachmentActions` (`lk-attachment-actions, [lkAttachmentActions]`, `data-slot="attachment-actions"`)
- `LkAttachmentAction` (`button[lkAttachmentAction], a[lkAttachmentAction]` wrapping/extending `LkButton` with `variant="ghost"`, `size="icon-xs"`, `data-slot="attachment-action"`)
- `LkAttachmentTrigger` (`button[lkAttachmentTrigger], a[lkAttachmentTrigger], [lkAttachmentTrigger]`, `data-slot="attachment-trigger"`, default `type="button"` on native `<button>`)

### 6. Message Scroller (`projects/lk/src/lib/components/message-scroller/`)
- `message-scroller-types.ts`: Constants (`DEFAULT_SCROLL_EDGE_THRESHOLD = 8`, `DEFAULT_SCROLL_PREVIOUS_ITEM_PEEK = 64`, `SCROLL_POSITION_EPSILON = 0.5`, `AUTOSCROLLING_CLEAR_DELAY = 180`), `MessageScrollerMode`, `MessageScrollerDefaultScrollPosition`, `MessageScrollerScrollable`, `MessageScrollerVisibilityState`, `MessageScrollerScrollOptions`.
- `message-scroller-geometry.ts`: Pure DOM measurement helpers (viewport edge checks, item anchor lookup, flex gap calculation, visible message IDs).
- `message-scroller.service.ts`: `LkMessageScrollerController` (`@Injectable()`) managing signals (`scrollable`, `visibility`, `isAutoScrolling`, `pendingDefaultScroll`), `ResizeObserver`, `MutationObserver`, `IntersectionObserver`, `scroll` / `wheel` / `touchstart` / `keydown` user-intent detection, dynamic `scrollAnchor` spacer, `preserveScrollOnPrepend`, and commands (`scrollToEnd`, `scrollToStart`, `scrollToMessage`).
- `message-scroller.ts`:
  - `LkMessageScrollerProvider` (`lk-message-scroller-provider, [lkMessageScrollerProvider]`) — optional outer provider for external buttons/toolbars.
  - `LkMessageScroller` (`lk-message-scroller, [lkMessageScroller]`, `data-slot="message-scroller"`).
  - `LkMessageScrollerViewport` (`lk-message-scroller-viewport, [lkMessageScrollerViewport]`, `data-slot="message-scroller-viewport"`).
  - `LkMessageScrollerContent` (`lk-message-scroller-content, [lkMessageScrollerContent]`, `data-slot="message-scroller-content"`).
  - `LkMessageScrollerItem` (`lk-message-scroller-item, [lkMessageScrollerItem]`, `data-slot="message-scroller-item"`, inputs: `messageId`, `scrollAnchor`).
  - `LkMessageScrollerButton` (`button[lkMessageScrollerButton], lk-message-scroller-button`, `data-slot="message-scroller-button"`, `direction`: `'start' | 'end'`, `variant`: `ButtonVariant = 'secondary'`, `size`: `ButtonSize = 'icon-sm'`, renders default `ArrowDownIcon` + `sr-only` label when no custom content projected).

## Testing Strategy

- **Unit Tests (`*.spec.ts` in each component folder)**:
  - `message.spec.ts`: `align` (`start` / `end`), `data-slot` attributes, `MessageGroup`, `MessageAvatar`, `MessageHeader`, `MessageFooter`.
  - `bubble.spec.ts`: All 7 `variant` classes, `align`, `BubbleReactions` `side`/`align` positioning, `BubbleGroup`.
  - `marker.spec.ts`: `default`, `separator`, `border` variants, `aria-hidden="true"` on `MarkerIcon`.
  - `attachment.spec.ts`: `state` (`idle`, `uploading`, `processing`, `error`, `done`), `size` (`default`, `sm`, `xs`), `orientation` (`horizontal`, `vertical`), `AttachmentMedia` `variant`, `AttachmentAction` click isolation vs. `AttachmentTrigger`.
  - `message-scroller.spec.ts`: Stub `ResizeObserver`, `MutationObserver`, `IntersectionObserver`, and `scrollTo` / `scrollHeight` / `clientHeight` / `scrollTop` in `jsdom` (matching `carousel.spec.ts` pattern). Verify `defaultScrollPosition` (`start` / `end`), `autoScroll` on content resize/mutation, pause on user wheel/scroll-up, `scrollAnchor` spacer behavior, `preserveScrollOnPrepend`, and `LkMessageScrollerButton` `data-active` + click/`Enter` scroll-to-end.
- **Verification Gates**: `ng build lk`, `ng test lk --watch=false`, `ng build docs`, `buddhi scripts verify-a11y`.

## Project Structure

### Documentation (this feature)

```text
.buddhi/specs/007-stage-6-chat-primitives/
├── spec.md              # Feature specification
├── plan.md              # This file (/spec-plan output)
└── tasks.md             # Task breakdown (/spec-tasks output)
```

### Source Code (repository root)

```text
projects/lk/src/
├── public-api.ts                                   # Export all 5 Stage 6 component modules
├── styles/tokens.css                               # Add shimmer, scroll-fade-x/b, scrollbar-* utilities
└── lib/components/
    ├── attachment/
    │   ├── attachment.ts
    │   ├── attachment.spec.ts
    │   └── index.ts
    ├── bubble/
    │   ├── bubble.ts
    │   ├── bubble.spec.ts
    │   └── index.ts
    ├── marker/
    │   ├── marker.ts
    │   ├── marker.spec.ts
    │   └── index.ts
    ├── message/
    │   ├── message.ts
    │   ├── message.spec.ts
    │   └── index.ts
    └── message-scroller/
        ├── message-scroller-types.ts
        ├── message-scroller-geometry.ts
        ├── message-scroller.service.ts
        ├── message-scroller.ts
        ├── message-scroller.spec.ts
        └── index.ts

projects/docs/src/app/docs/components/
├── attachment/          # ng-doc.page.ts (order: 57), index.md, attachment-demo.component.ts
├── bubble/              # ng-doc.page.ts (order: 58), index.md, bubble-demo.component.ts
├── marker/              # ng-doc.page.ts (order: 59), index.md, marker-demo.component.ts
├── message/             # ng-doc.page.ts (order: 60), index.md, message-demo.component.ts
└── message-scroller/    # ng-doc.page.ts (order: 61), index.md, message-scroller-demo.component.ts
```

## Complexity Tracking

No `AGENTS.md` or `DESIGN.md` violations. All 5 component families use native HTML elements, Angular 22 signals, and existing workspace dependencies.
