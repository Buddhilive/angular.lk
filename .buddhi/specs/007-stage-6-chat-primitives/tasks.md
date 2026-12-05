---
description: "Task breakdown for Stage 6 — AI / Chat UI Primitives"
---

# Tasks: Stage 6 — AI / Chat UI Primitives

**Input**: Design documents from `.buddhi/specs/007-stage-6-chat-primitives/`  
**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md)

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (`US1`–`US5`)

---

## Phase 1: Setup (Shared Structure)

**Purpose**: Prepare component directories and verify baseline library build/test health.

- [x] T001 Create component directories under `projects/lk/src/lib/components/` for `attachment`, `bubble`, `marker`, `message`, and `message-scroller`
- [x] T002 [P] Create NgDoc page directories under `projects/docs/src/app/docs/components/` for `attachment`, `bubble`, `marker`, `message`, and `message-scroller`

---

## Phase 2: Foundational (Blocking CSS Utilities)

**Purpose**: Add shared CSS utilities required by Stage 6 primitives (`Attachment`, `MessageScroller`) before component implementation.

**⚠️ CRITICAL**: Must be complete before `US2` and `US3` styling/animations work out-of-the-box.

- [x] T003 Add `.shimmer` keyframe/utility, `.scroll-fade-x`, `.scroll-fade-b`, `.scrollbar-none`, `.scrollbar-thin`, and `.scrollbar-gutter-stable` utilities with `@media (prefers-reduced-motion: reduce)` guards to `projects/lk/src/styles/tokens.css`

**Checkpoint**: Foundation ready — user story implementation can now begin in parallel or priority order.

---

## Phase 3: User Story 1 - Message & Bubble Conversation Layout (Priority: P1) 🎯 MVP

**Goal**: Deliver `LkMessage*` and `LkBubble*` primitives for aligned AI/chat conversation turns, semantic bubble variants, and floating reaction pills.

**Independent Test**: `ng test lk --watch=false` passes `message.spec.ts` and `bubble.spec.ts`, verifying `start`/`end` alignment, all 7 bubble variants, `BubbleReactions` placement, and interactive focus rings.

### Tests for User Story 1 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T004 [P] [US1] Write unit tests for `LkMessageGroup`, `LkMessage`, `LkMessageAvatar`, `LkMessageContent`, `LkMessageHeader`, and `LkMessageFooter` in `projects/lk/src/lib/components/message/message.spec.ts`
- [x] T005 [P] [US1] Write unit tests for `LkBubbleGroup`, `LkBubble` (7 variants + `align`), `LkBubbleContent`, and `LkBubbleReactions` (`side` + `align`) in `projects/lk/src/lib/components/bubble/bubble.spec.ts`

### Implementation for User Story 1

- [x] T006 [P] [US1] Implement `LkMessageGroup`, `LkMessage`, `LkMessageAvatar`, `LkMessageContent`, `LkMessageHeader`, `LkMessageFooter` in `projects/lk/src/lib/components/message/message.ts` and export via `projects/lk/src/lib/components/message/index.ts`
- [x] T007 [P] [US1] Implement `LkBubbleGroup`, `LkBubble` (`cva` 7 variants), `LkBubbleContent`, `LkBubbleReactions` in `projects/lk/src/lib/components/bubble/bubble.ts` and export via `projects/lk/src/lib/components/bubble/index.ts`
- [x] T008 [US1] Export `message` and `bubble` modules from `projects/lk/src/public-api.ts`
- [x] T009 [US1] Verify `Bubble` (`default`, `secondary`, `muted`, `tinted`, `outline`, `ghost`, `destructive`) foreground/background contrast in light and dark modes via `check_contrast` / `buddhi scripts contrast`

**Checkpoint**: User Story 1 (MVP) is complete and independently verifiable (`ng test lk --watch=false`).

---

## Phase 4: User Story 2 - Auto-Scrolling Streaming Container (Priority: P2)

**Goal**: Deliver `LkMessageScroller*` with Full Shadcn Parity (`autoScroll`, `defaultScrollPosition`, `scrollAnchor` dynamic spacer, `preserveScrollOnPrepend`, `scrollToEnd`/`scrollToStart`/`scrollToMessage`, and `LkMessageScrollerButton`).

**Independent Test**: `ng test lk --watch=false` passes `message-scroller.spec.ts` with mocked `ResizeObserver`/`MutationObserver`/`IntersectionObserver`, verifying sticky bottom scroll, pause on user scroll-up, `scrollAnchor`, `preserveScrollOnPrepend`, and button activation.

### Tests for User Story 2 ⚠️

- [x] T010 [US2] Write unit tests for `LkMessageScroller` lifecycle, `autoScroll`, user scroll-up pause, `scrollAnchor`, `preserveScrollOnPrepend`, and `LkMessageScrollerButton` keyboard/click navigation in `projects/lk/src/lib/components/message-scroller/message-scroller.spec.ts`

### Implementation for User Story 2

- [x] T011 [P] [US2] Define constants, enums, and state types in `projects/lk/src/lib/components/message-scroller/message-scroller-types.ts`
- [x] T012 [P] [US2] Implement pure DOM geometry and anchor-lookup helpers in `projects/lk/src/lib/components/message-scroller/message-scroller-geometry.ts`
- [x] T013 [US2] Implement SSR-safe `LkMessageScrollerController` (`ResizeObserver`, `MutationObserver`, `IntersectionObserver`, `requestAnimationFrame` coalescing, `scrollAnchor` spacer, `preserveScrollOnPrepend`, and scroll commands) in `projects/lk/src/lib/components/message-scroller/message-scroller.service.ts` (depends on T011, T012)
- [x] T014 [US2] Implement `LkMessageScrollerProvider`, `LkMessageScroller`, `LkMessageScrollerViewport`, `LkMessageScrollerContent`, `LkMessageScrollerItem`, and `LkMessageScrollerButton` (composing `LkButton` + `ArrowDownIcon` + `sr-only` label) in `projects/lk/src/lib/components/message-scroller/message-scroller.ts` and `projects/lk/src/lib/components/message-scroller/index.ts` (depends on T013)
- [x] T015 [US2] Export `message-scroller` from `projects/lk/src/public-api.ts`

**Checkpoint**: User Story 2 is complete and independently verifiable.

---

## Phase 5: User Story 3 - File & Media Attachments (Priority: P3)

**Goal**: Deliver `LkAttachment*` primitives supporting `horizontal`/`vertical` orientations, `default | sm | xs` sizes, `icon`/`image` media variants, `idle | uploading | processing | error | done` states, and layered `AttachmentAction` over `AttachmentTrigger`.

**Independent Test**: `ng test lk --watch=false` passes `attachment.spec.ts`, verifying sizes, orientations, states (`shimmer` on `uploading`/`processing`, destructive `error`), and action button click isolation.

### Tests for User Story 3 ⚠️

- [x] T016 [US3] Write unit tests for `LkAttachmentGroup`, `LkAttachment`, `LkAttachmentMedia`, `LkAttachmentContent`, `LkAttachmentTitle`, `LkAttachmentDescription`, `LkAttachmentActions`, `LkAttachmentAction`, and `LkAttachmentTrigger` in `projects/lk/src/lib/components/attachment/attachment.spec.ts`

### Implementation for User Story 3

- [x] T017 [US3] Implement `LkAttachment*` directives/components (reusing `LkButton` for `LkAttachmentAction`) in `projects/lk/src/lib/components/attachment/attachment.ts` and `projects/lk/src/lib/components/attachment/index.ts`
- [x] T018 [US3] Export `attachment` from `projects/lk/src/public-api.ts`
- [x] T019 [US3] Verify `Attachment` (`error` destructive text, `muted-foreground` description) contrast via `check_contrast` / `buddhi scripts contrast`

**Checkpoint**: User Story 3 is complete and independently verifiable.

---

## Phase 6: User Story 4 - Inline & Separator Timeline Markers (Priority: P4)

**Goal**: Deliver `LkMarker`, `LkMarkerIcon`, and `LkMarkerContent` supporting `default`, `separator`, and `border` variants with accessible `aria-hidden` icon handling.

**Independent Test**: `ng test lk --watch=false` passes `marker.spec.ts`, verifying all 3 variants and `aria-hidden="true"` on `LkMarkerIcon`.

### Tests for User Story 4 ⚠️

- [x] T020 [US4] Write unit tests for `LkMarker`, `LkMarkerIcon`, and `LkMarkerContent` in `projects/lk/src/lib/components/marker/marker.spec.ts`

### Implementation for User Story 4

- [x] T021 [US4] Implement `LkMarker`, `LkMarkerIcon` (`aria-hidden="true"`), and `LkMarkerContent` in `projects/lk/src/lib/components/marker/marker.ts` and `projects/lk/src/lib/components/marker/index.ts`
- [x] T022 [US4] Export `marker` from `projects/lk/src/public-api.ts`

**Checkpoint**: User Story 4 is complete and all 5 Stage 6 `lk` primitives are exported and tested.

---

## Phase 7: User Story 5 - NgDoc Documentation & Live Examples (Priority: P5)

**Goal**: Document all 5 Stage 6 primitives in `projects/docs` with interactive Angular demos and API docs.

**Independent Test**: `ng build docs` compiles with 0 errors.

- [x] T023 [P] [US5] Create NgDoc page (`ng-doc.page.ts`, `index.md`, `attachment-demo.component.ts`) in `projects/docs/src/app/docs/components/attachment/`
- [x] T024 [P] [US5] Create NgDoc page (`ng-doc.page.ts`, `index.md`, `bubble-demo.component.ts`) in `projects/docs/src/app/docs/components/bubble/`
- [x] T025 [P] [US5] Create NgDoc page (`ng-doc.page.ts`, `index.md`, `marker-demo.component.ts`) in `projects/docs/src/app/docs/components/marker/`
- [x] T026 [P] [US5] Create NgDoc page (`ng-doc.page.ts`, `index.md`, `message-demo.component.ts`) in `projects/docs/src/app/docs/components/message/`
- [x] T027 [P] [US5] Create NgDoc page (`ng-doc.page.ts`, `index.md`, `message-scroller-demo.component.ts`) in `projects/docs/src/app/docs/components/message-scroller/`

**Checkpoint**: All 5 NgDoc pages are authored and ready for `ng build docs`.

---

## Phase 8: Polish & Cross-Cutting Verification

**Purpose**: Final build, test, accessibility gate, and roadmap/governance updates.

- [x] T028 Update `.buddhi/COMPONENTS.md` to mark Stage 6 components (#57–#61) as `*(done)*` and record `LkMessageScroller` & `LkAttachment` accessibility decisions in `A11Y-DECISIONS.md`
- [x] T029 Run `ng build lk`, `ng test lk --watch=false`, and `ng build docs` via `terminal-runner` and verify 0 errors / 100% passing tests
- [x] T030 Run `buddhi scripts verify-a11y` via `terminal-runner` and confirm 0 WCAG 2.2 AA violations

---

## Dependencies & Execution Order

- **Phase 1 (Setup)** → **Phase 2 (`tokens.css` utilities)** → **Phases 3–6 (US1–US4)** → **Phase 7 (US5 NgDoc)** → **Phase 8 (Polish & Verification)**
- Within Phases 3–6, tests (`T004–T005`, `T010`, `T016`, `T020`) are written before implementation.
- `US1` (`Message` + `Bubble`), `US2` (`MessageScroller`), `US3` (`Attachment`), and `US4` (`Marker`) are independent once Phase 2 (`tokens.css`) is complete and can be implemented in parallel or in priority order (`P1 → P2 → P3 → P4`).
- All 5 NgDoc tasks (`T023–T027`) in Phase 7 are marked `[P]` and can run in parallel once their respective `lk` components are exported.
