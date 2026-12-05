# Feature Specification: Stage 6 — AI / Chat UI Primitives

**Feature Branch**: `007-stage-6-chat-primitives`

**Created**: 2026-12-05

**Status**: Draft

**Input**: User description: "Stage 6 — AI / Chat UI Primitives (5 Components) as specified in `.buddhi/COMPONENTS.md`, referring to `.ref/ui`."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Message & Bubble Conversation Layout (Priority: P1)

A developer building an AI chat or messaging interface can compose aligned conversation turns using `Message` (`MessageGroup`, `Message`, `MessageAvatar`, `MessageContent`, `MessageHeader`, `MessageFooter`) paired with `Bubble` (`BubbleGroup`, `Bubble`, `BubbleContent`, `BubbleReactions`). Assistant/incoming turns align to `start` and user/outgoing turns align to `end`, with automatic row reversal, avatar alignment, semantic bubble variants, and optional floating reaction pills.

**Why this priority**: `Message` and `Bubble` form the core visual and semantic structure of every chat or AI assistant thread. Implementing them first delivers an immediately usable MVP conversation layout without requiring scrolling observers or attachment chips.

**Independent Test**: Can be fully tested by rendering a `MessageGroup` containing `start` and `end` `Message` items with `MessageAvatar`, `MessageHeader`, `Bubble` (across all 7 variants), `BubbleReactions`, and `MessageFooter`, and verifying alignment, CSS `data-slot`/`data-variant`/`data-align` attributes, and interactive `BubbleContent` focus states.

**Acceptance Scenarios**:

1. **Given** a `Message` with `align="end"` containing a `Bubble` and `MessageAvatar`, **When** rendered, **Then** the message row reverses horizontally, the bubble aligns to the end, and `MessageAvatar` aligns to the bottom of the message content (accounting for `MessageFooter` offset when present).
2. **Given** a `Bubble` with any of the 7 variants (`default`, `secondary`, `muted`, `tinted`, `outline`, `ghost`, `destructive`), **When** rendered, **Then** `BubbleContent` applies the corresponding semantic token colors, border, and hover styles (when interactive) from `tokens.css` in both light and dark modes.
3. **Given** a `Bubble` with `BubbleReactions` configured with `side` (`top` | `bottom`) and `align` (`start` | `end`), **When** rendered, **Then** the reaction pill anchors cleanly to the specified corner of the bubble with a crisp ring separating it from the bubble surface.

---

### User Story 2 - Auto-Scrolling Streaming Container (Priority: P2)

A developer can wrap a conversation thread inside `MessageScroller` (`MessageScroller`, `MessageScrollerViewport`, `MessageScrollerContent`, `MessageScrollerItem`, `MessageScrollerButton`) so that the viewport automatically sticks to the bottom as new messages or streamed AI tokens expand the content, pauses auto-scroll if the user manually scrolls up to read history, and reveals a floating scroll-to-end (or scroll-to-start) button to jump back.

**Why this priority**: AI chat interfaces stream tokens and dynamically resize message items; without an intelligent scroll container that respects user scroll intent, reading history during streaming is broken.

**Independent Test**: Can be fully tested by rendering a scrollable `MessageScroller` with `MessageScrollerItem` elements, appending or resizing items while pinned at the bottom (verifying auto-scroll), scrolling away from the bottom (verifying auto-scroll pauses and `MessageScrollerButton` becomes active), and clicking `MessageScrollerButton` (verifying scroll-to-end and button deactivation).

**Acceptance Scenarios**:

1. **Given** a `MessageScroller` whose viewport is pinned at the bottom, **When** new `MessageScrollerItem` elements are added or an existing item grows in height (e.g. during AI token streaming), **Then** the viewport automatically scrolls to keep the bottom visible without horizontal jitter.
2. **Given** a `MessageScroller` while content is growing, **When** the user scrolls upward away from the bottom threshold, **Then** auto-scrolling pauses so the user's reading position is preserved, and `MessageScrollerButton` (`direction="end"`) transitions to `data-active="true"`.
3. **Given** an active `MessageScrollerButton`, **When** the user clicks it or activates it via keyboard (`Enter` / `Space`), **Then** the viewport scrolls to the target edge (end or start) and `MessageScrollerButton` transitions back to `data-active="false"`.

---

### User Story 3 - File & Media Attachments (Priority: P3)

A developer can render file, document, and image attachments inside chat messages or composer bars using `Attachment` (`AttachmentGroup`, `Attachment`, `AttachmentMedia`, `AttachmentContent`, `AttachmentTitle`, `AttachmentDescription`, `AttachmentActions`, `AttachmentAction`, `AttachmentTrigger`) supporting `horizontal` and `vertical` orientations, `default | sm | xs` sizes, and `idle | uploading | processing | error | done` states.

**Why this priority**: File uploads and media previews are essential secondary capabilities in modern AI chat composers and message turns, building directly on `LkButton` and `tokens.css` utilities.

**Independent Test**: Can be fully tested by rendering an `AttachmentGroup` with `Attachment` items across all sizes, orientations, media variants (`icon` | `image`), and states (`idle`, `uploading`, `processing`, `error`, `done`), verifying layout, dashed idle border, error styling, shimmer title state, and action/trigger click behavior.

**Acceptance Scenarios**:

1. **Given** an `Attachment` with `state="uploading"` or `state="processing"`, **When** rendered, **Then** `AttachmentTitle` displays the shimmer loading indicator (respecting `prefers-reduced-motion`) and `AttachmentMedia` with `variant="image"` dims the preview until `state="done"`.
2. **Given** an `Attachment` with `state="error"`, **When** rendered, **Then** the container displays destructive border styling, `AttachmentMedia` uses destructive tinting, and `AttachmentDescription` renders the error text in destructive color.
3. **Given** an `Attachment` containing both an `AttachmentTrigger` and `AttachmentActions` (`AttachmentAction`), **When** the user activates an action button, **Then** the action button receives the click above the full-card trigger (`z-20` vs `z-10`) without accidentally firing the card trigger.

---

### User Story 4 - Inline & Separator Timeline Markers (Priority: P4)

A developer can insert non-bubble status updates, timestamps, day dividers, or tool-execution notices into a chat stream using `Marker` (`Marker`, `MarkerIcon`, `MarkerContent`) in `default`, `separator` (centered with flanking hairline rules), or `border` (bottom-bordered) variants.

**Why this priority**: Markers provide lightweight visual separation and system-event context between message groups; they are simple, self-contained primitives with no complex state.

**Independent Test**: Can be fully tested by rendering `Marker` in `default`, `separator`, and `border` variants with `MarkerIcon` and `MarkerContent` (including inline links), and verifying layout and `aria-hidden="true"` on the decorative icon.

**Acceptance Scenarios**:

1. **Given** a `Marker` with `variant="separator"` containing `MarkerContent`, **When** rendered, **Then** flanking hairline `::before` and `::after` dividers stretch across the remaining width while `MarkerContent` stays centered.
2. **Given** a `Marker` with `MarkerIcon` and `MarkerContent`, **When** rendered, **Then** `MarkerIcon` has `aria-hidden="true"` so screen readers announce only the meaningful `MarkerContent` text.

---

### User Story 5 - NgDoc Documentation & Live Examples (Priority: P5)

A library consumer can browse interactive documentation, live Angular demos, and auto-generated API tables for all 5 Stage 6 components (`Attachment`, `Bubble`, `Marker`, `Message`, `Message Scroller`) in `projects/docs` under NgDoc.

**Why this priority**: Per `COMPONENTS.md`, every component in `angular.lk` is documented in `projects/docs` with live demos and API docs, ensuring discoverability and parity with Stages 1–5.

**Independent Test**: Can be verified by building `projects/docs` (`ng build docs`) with zero errors and confirming each of the 5 component pages renders its live examples and API reference.

**Acceptance Scenarios**:

1. **Given** the `projects/docs` application, **When** `ng build docs` is executed, **Then** all 5 Stage 6 NgDoc pages compile cleanly with live interactive demos and TypeScript API documentation.

---

### Edge Cases

- **Long unbroken content in bubbles**: Very long URLs, code tokens, or unbroken strings inside `BubbleContent` and `MessageContent` must wrap (`wrap-break-word`) without overflowing the `max-w-[80%]` bubble or `MessageScrollerViewport` horizontally.
- **User scroll vs. programmatic scroll**: Rapidly appending or resizing items in `MessageScroller` while the user is scrolled up must never yank the viewport back to the bottom; only explicit user action (`MessageScrollerButton` or programmatic `scrollToEnd()`) or returning within the bottom threshold re-engages sticky auto-scroll.
- **Empty or single-item scroller**: When `MessageScrollerContent` does not overflow `MessageScrollerViewport`, `MessageScrollerButton` must remain inactive (`data-active="false"`, `pointer-events-none`).
- **RTL layout**: `Message` (`align="end"`), `MessageScrollerButton` (`inset-s-1/2`, `rtl:translate-x-1/2`), and `AttachmentGroup` horizontal scroll fade must behave symmetrically in `dir="rtl"` contexts.
- **Reduced motion**: When `prefers-reduced-motion: reduce` is active, the `shimmer` animation on `AttachmentTitle`, smooth scrolling in `MessageScroller`, and `MessageScrollerButton` transitions must respect reduced-motion preferences.
- **SSR / non-browser environments**: `MessageScroller` observers (`ResizeObserver`, `MutationObserver`) and `scrollTo` calls must guard against missing browser globals or execute safely in `afterNextRender` / browser-only lifecycle hooks so SSR builds (`projects/docs`) never throw.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST export the **Attachment** primitive family (`LkAttachment`, `LkAttachmentGroup`, `LkAttachmentMedia`, `LkAttachmentContent`, `LkAttachmentTitle`, `LkAttachmentDescription`, `LkAttachmentActions`, `LkAttachmentAction`, `LkAttachmentTrigger`) supporting `state` (`idle | uploading | processing | error | done`), `size` (`default | sm | xs`), `orientation` (`horizontal | vertical`), and media `variant` (`icon | image`).
- **FR-002**: System MUST export the **Bubble** primitive family (`LkBubbleGroup`, `LkBubble`, `LkBubbleContent`, `LkBubbleReactions`) supporting `variant` (`default | secondary | muted | tinted | outline | ghost | destructive`), `align` (`start | end`), and reaction placement `side` (`top | bottom`) and `align` (`start | end`).
- **FR-003**: System MUST export the **Marker** primitive family (`LkMarker`, `LkMarkerIcon`, `LkMarkerContent`) supporting `variant` (`default | separator | border`).
- **FR-004**: System MUST export the **Message** primitive family (`LkMessageGroup`, `LkMessage`, `LkMessageAvatar`, `LkMessageContent`, `LkMessageHeader`, `LkMessageFooter`) supporting `align` (`start | end`) and coordinating alignment/padding with nested `LkBubble` via `data-slot` and `group-data-[align=end]/message` selectors.
- **FR-005**: System MUST export the **Message Scroller** primitive family (`LkMessageScroller`, `LkMessageScrollerViewport`, `LkMessageScrollerContent`, `LkMessageScrollerItem`, `LkMessageScrollerButton`) with signal-driven scroll state, `ResizeObserver` / `MutationObserver` auto-scroll on content growth when pinned, scroll-away pause detection, `scrollAnchor` item support, and `direction` (`start | end`) button navigation.
- **FR-006**: All 5 component families MUST follow `angular.lk` Angular 22 conventions: standalone directives/components by default, signal inputs/models/outputs (`input()`, `computed()`), `cn()` host class merging, zero `ngClass`/`ngStyle`, `data-slot` attributes mirroring `.ref/ui`, and public exports from `projects/lk/src/public-api.ts`.
- **FR-007**: `projects/lk/src/styles/tokens.css` MUST define the supporting CSS utilities used by Stage 6 (`shimmer`, `scroll-fade-x`, `scroll-fade-b`, `scrollbar-none`, `scrollbar-thin`, `scrollbar-gutter-stable`) using `DESIGN.md` tokens and `prefers-reduced-motion` guards.
- **FR-008**: **Accessibility (A11Y — WCAG 2.2 AA / EN 301 549)**:
  - All foreground/background pairs across `Bubble` variants (including `tinted` and `destructive`), `Attachment` states (`error`, `muted-foreground`), and `Marker` MUST meet WCAG 2.2 AA contrast (4.5:1 normal text, 3:1 UI components) verified via `check_contrast` / `buddhi scripts contrast` against `DESIGN.md` `oklch` tokens (per `.agents/skills/a11y/SKILL.md`).
  - Interactive elements (`LkAttachmentTrigger`, `LkAttachmentAction`, `LkMessageScrollerButton`, interactive `LkBubbleContent`) MUST be keyboard operable (`Tab`, `Enter`/`Space`) and preserve an unbroken `:focus-visible` ring (`--ring`).
  - Icon-only `LkMessageScrollerButton` MUST include an accessible label (`sr-only` text or `aria-label` such as "Scroll to end" / "Scroll to start"), decorative `LkMarkerIcon` MUST set `aria-hidden="true"`, and `LkMessageScrollerButton` MUST disable pointer/focus interaction or indicate inactive state cleanly when hidden (`data-active="false"`).
- **FR-009**: Each of the 5 components MUST have unit tests (`*.spec.ts`) in `projects/lk` and an NgDoc documentation page (`ng-doc.page.ts` + `index.md` + live demos) in `projects/docs`.

### Key Entities

- **Attachment**: Represents a file or media item with `state` (`idle | uploading | processing | error | done`), `size` (`default | sm | xs`), `orientation` (`horizontal | vertical`), media `variant` (`icon | image`), optional overlay trigger, and action buttons.
- **Bubble**: Represents a styled message container with `variant`, `align` (`start | end`), and optional floating `BubbleReactions` (`side`, `align`).
- **Marker**: Represents a non-bubble timeline or status entry with `variant` (`default | separator | border`), optional decorative icon, and inline content.
- **Message**: Represents a conversation turn with `align` (`start | end`), optional avatar, header, footer, and stacked content/bubbles.
- **MessageScrollerState**: Represents the reactive scroll state of a `MessageScroller` viewport (whether scrollable, whether pinned to end/start, whether currently auto-scrolling, and button visibility/direction).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All 5 Stage 6 component families (`Attachment`, `Bubble`, `Marker`, `Message`, `Message Scroller`) are implemented, exported from `projects/lk/src/public-api.ts`, and `ng build lk` succeeds with 0 errors.
- **SC-002**: `ng test lk --watch=false` passes 100% of unit tests, including dedicated test suites for all 5 Stage 6 components covering variants, states, alignments, and `MessageScroller` auto-scroll/pause/scroll-to-edge behavior.
- **SC-003**: `ng build docs` succeeds with 0 errors, rendering NgDoc pages and live interactive demos for all 5 Stage 6 components.
- **SC-004**: Static accessibility verification (`buddhi scripts verify-a11y`) and contrast checks (`check_contrast` / `buddhi scripts contrast`) pass with 0 WCAG 2.2 AA violations across light and dark themes.
- **SC-005**: `COMPONENTS.md` parity reaches 61/61 UI components for Stages 1–6.

## Assumptions

- `LkButton` (Stage 1) is already implemented and will be reused by `LkAttachmentAction` and `LkMessageScrollerButton`.
- `lucide-angular` icons (e.g., `ArrowDownIcon` for `LkMessageScrollerButton`) are already available in the workspace.
- Consumer applications that want live AI streaming can feed signals into `MessageScrollerItem` / `BubbleContent`; `MessageScroller` handles DOM growth observation (`ResizeObserver` / `MutationObserver`) without coupling to any specific LLM SDK.
