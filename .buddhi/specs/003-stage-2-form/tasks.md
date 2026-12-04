---
description: "Task list for Stage 2 — Form Controls & Inputs (14 Components)"
---

# Tasks: Stage 2 — Form Controls & Inputs (14 Components)

**Input**: Design documents from `.buddhi/specs/003-stage-2-form/`
**Prerequisites**: `plan.md`, `spec.md`

**Format**: `[ID] [P?] [Story] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: User story identifier (`US1`..`US5`)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Ensure library peer dependencies and exports are ready for Stage 2.

- [x] T001 Add `@angular/cdk` and `@angular/forms` to `peerDependencies` in `projects/lk/package.json`
- [x] T002 [P] Verify `ng build lk` and `ng test lk --watch=false` baseline pass before Stage 2 edits

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared form-control utilities and field-context injection token required across all Stage 2 controls.

**⚠️ CRITICAL**: Complete before starting User Story 1–4 component implementations.

- [x] T003 Create shared `ControlValueAccessor` + signal helper (`createCvaCallbacks` / disabled & touched state sync) in `projects/lk/src/lib/utils/form-control.ts`
- [x] T004 [P] Create `LK_FIELD_CONTEXT` (`InjectionToken<LkFieldContext>`) for `controlId`, `descriptionId`, `errorId`, and `invalid` state wiring in `projects/lk/src/lib/utils/field-context.ts`
- [x] T005 [P] Add unit tests for `form-control.ts` and `field-context.ts` in `projects/lk/src/lib/utils/form-control.spec.ts`

**Checkpoint**: Foundation ready — user story slices can proceed.

---

## Phase 3: User Story 1 — Core Text & Native Choice Controls (Priority: P1) 🎯 MVP

**Goal**: Deliver `Input`, `Textarea`, `Checkbox`, `Radio Group`, `Switch`, and `Native Select` with full Signal Forms + `ControlValueAccessor` compatibility and WCAG 2.2 AA semantics.

**Independent Test**: Run `ng test lk --watch=false` for the 6 core component specs verifying Signal Forms `[formField]`, Reactive Forms `FormControl`, disabled/invalid states, and keyboard interactions.

### Tests for User Story 1

- [x] T006 [P] [US1] Write Vitest unit tests for `LkInput` (value binding, types incl. `file`, disabled, `aria-invalid`, `LK_FIELD_CONTEXT`) in `projects/lk/src/lib/components/input/input.spec.ts`
- [x] T007 [P] [US1] Write Vitest unit tests for `LkTextarea` (value binding, auto-resize, disabled, `aria-invalid`) in `projects/lk/src/lib/components/textarea/textarea.spec.ts`
- [x] T008 [P] [US1] Write Vitest unit tests for `LkCheckbox` (`checked`, `indeterminate`/`mixed`, `Space` vs `Enter`, Signal Forms `FormCheckboxControl` + CVA) in `projects/lk/src/lib/components/checkbox/checkbox.spec.ts`
- [x] T009 [P] [US1] Write Vitest unit tests for `LkRadioGroup` & `LkRadioGroupItem` (arrow navigation, disabled item skip, Signal Forms `FormValueControl` + CVA) in `projects/lk/src/lib/components/radio-group/radio-group.spec.ts`
- [x] T010 [P] [US1] Write Vitest unit tests for `LkSwitch` (`role="switch"`, `aria-checked`, `Space`/`Enter`, Signal Forms `FormCheckboxControl` + CVA) in `projects/lk/src/lib/components/switch/switch.spec.ts`
- [x] T011 [P] [US1] Write Vitest unit tests for `LkNativeSelect` (size variants, `<optgroup>`, `aria-invalid`, value sync) in `projects/lk/src/lib/components/native-select/native-select.spec.ts`

### Implementation for User Story 1

- [x] T012 [P] [US1] Implement `LkInput` (`input[lkInput]`) in `projects/lk/src/lib/components/input/input.ts` and `index.ts` (ref `.ref/ui/apps/v4/registry/new-york-v4/ui/input.tsx`)
- [x] T013 [P] [US1] Implement `LkTextarea` (`textarea[lkTextarea]`) with optional auto-resize in `projects/lk/src/lib/components/textarea/textarea.ts` and `index.ts` (ref `.ref/ui/apps/v4/registry/new-york-v4/ui/textarea.tsx`)
- [x] T014 [P] [US1] Implement `LkCheckbox` (`lk-checkbox`) with native `<input type="checkbox">` / indeterminate support in `projects/lk/src/lib/components/checkbox/checkbox.ts` and `index.ts` (ref `.ref/ui/apps/v4/registry/new-york-v4/ui/checkbox.tsx`)
- [x] T015 [P] [US1] Implement `LkRadioGroup` & `LkRadioGroupItem` (`lk-radio-group`, `lk-radio-group-item`) in `projects/lk/src/lib/components/radio-group/radio-group.ts` and `index.ts` (ref `.ref/ui/apps/v4/registry/new-york-v4/ui/radio-group.tsx`)
- [x] T016 [P] [US1] Implement `LkSwitch` (`lk-switch` with `<button type="button" role="switch">`) in `projects/lk/src/lib/components/switch/switch.ts` and `index.ts` (ref `.ref/ui/apps/v4/registry/new-york-v4/ui/switch.tsx`)
- [x] T017 [P] [US1] Implement `LkNativeSelect` (`select[lkNativeSelect]`, `LkNativeSelectOption`, `LkNativeSelectOptGroup`) in `projects/lk/src/lib/components/native-select/native-select.ts` and `index.ts` (ref `.ref/ui/apps/v4/registry/new-york-v4/ui/native-select.tsx`)
- [x] T018 [US1] Verify all US1 unit tests pass via `ng test lk --watch=false`

**Checkpoint**: User Story 1 (MVP) is complete and independently verified.

---

## Phase 4: User Story 2 — Field Composition, Validation & Form Bridge (Priority: P2)

**Goal**: Deliver `Field`, `Input Group`, and `Form` for semantic field grouping, input addons, and Signal Forms / Reactive Forms validation feedback.

**Independent Test**: Run Vitest specs for `Field`, `Input Group`, and `Form` verifying `aria-describedby`, `aria-invalid`, addon focus delegation, and validation message rendering in both Signal Forms and Reactive Forms.

### Tests for User Story 2

- [x] T019 [P] [US2] Write Vitest unit tests for `LkField` sub-parts (`FieldSet`, `FieldLegend`, `FieldGroup`, `FieldLabel`, `FieldDescription`, `FieldError`, `FieldSeparator`) in `projects/lk/src/lib/components/field/field.spec.ts`
- [x] T020 [P] [US2] Write Vitest unit tests for `LkInputGroup` sub-parts (`InputGroupAddon`, `InputGroupButton`, `InputGroupText`, `InputGroupInput`, `InputGroupTextarea`) in `projects/lk/src/lib/components/input-group/input-group.spec.ts`
- [x] T021 [P] [US2] Write Vitest unit tests for `LkForm` bridge (`FormField`, `FormItem`, `FormLabel`, `FormControl`, `FormDescription`, `FormMessage`) with both Signal Forms and Reactive Forms in `projects/lk/src/lib/components/form/form.spec.ts`

### Implementation for User Story 2

- [x] T022 [P] [US2] Implement `LkField` and sub-components/directives providing `LK_FIELD_CONTEXT` in `projects/lk/src/lib/components/field/field.ts` and `index.ts` (ref `.ref/ui/apps/v4/registry/new-york-v4/ui/field.tsx`)
- [x] T023 [P] [US2] Implement `LkInputGroup` and addon/input/textarea/button/text sub-components in `projects/lk/src/lib/components/input-group/input-group.ts` and `index.ts` (ref `.ref/ui/apps/v4/registry/new-york-v4/ui/input-group.tsx`)
- [x] T024 [US2] Implement `LkForm` Signal Forms & Reactive Forms bridge directives/components in `projects/lk/src/lib/components/form/form.ts` and `index.ts` (ref `.ref/ui/apps/v4/registry/new-york-v4/ui/form.tsx`)
- [x] T025 [US2] Verify all US2 unit tests pass via `ng test lk --watch=false`

**Checkpoint**: User Stories 1 and 2 work independently and compose together cleanly.

---

## Phase 5: User Story 3 — Interactive Selection & Toggle Controls (Priority: P3)

**Goal**: Deliver `Select` (`@angular/cdk/overlay` + `@angular/cdk/listbox`), `Toggle`, and `Toggle Group` with roving tabindex and full keyboard navigation.

**Independent Test**: Run Vitest specs for `Select`, `Toggle`, and `Toggle Group` verifying CDK overlay open/close, Escape focus restoration, arrow/typeahead navigation, and single/multiple toggle selection.

### Tests for User Story 3

- [x] T026 [P] [US3] Write Vitest unit tests for `LkSelect` (trigger, CDK overlay open/close, Escape focus restore, groups/labels/separators, typeahead, disabled options, Signal Forms + CVA) in `projects/lk/src/lib/components/select/select.spec.ts`
- [x] T027 [P] [US3] Write Vitest unit tests for `LkToggle` (`aria-pressed`, `cva` variants & sizes, Signal Forms + CVA) in `projects/lk/src/lib/components/toggle/toggle.spec.ts`
- [x] T028 [P] [US3] Write Vitest unit tests for `LkToggleGroup` & `LkToggleGroupItem` (`single` vs `multiple` mode, roving tabindex, horizontal/vertical arrows, Signal Forms + CVA) in `projects/lk/src/lib/components/toggle-group/toggle-group.spec.ts`

### Implementation for User Story 3

- [x] T029 [P] [US3] Implement `LkToggle` (`button[lkToggle]`, `lk-toggle`) with `cva` variants (`default`, `outline`) and sizes (`default`, `sm`, `lg`) in `projects/lk/src/lib/components/toggle/toggle.ts` and `index.ts` (ref `.ref/ui/apps/v4/registry/new-york-v4/ui/toggle.tsx`)
- [x] T030 [P] [US3] Implement `LkToggleGroup` & `LkToggleGroupItem` with roving tabindex (`@angular/cdk/a11y` or signal focus manager) in `projects/lk/src/lib/components/toggle-group/toggle-group.ts` and `index.ts` (ref `.ref/ui/apps/v4/registry/new-york-v4/ui/toggle-group.tsx`)
- [x] T031 [US3] Implement `LkSelect` (`lk-select`, `lk-select-trigger`, `lk-select-value`, `lk-select-content`, `lk-select-group`, `lk-select-label`, `lk-select-item`, `lk-select-separator`, scroll buttons) using `@angular/cdk/overlay` and `@angular/cdk/listbox` in `projects/lk/src/lib/components/select/select.ts` and `index.ts` (ref `.ref/ui/apps/v4/registry/new-york-v4/ui/select.tsx`)
- [x] T032 [US3] Verify all US3 unit tests pass via `ng test lk --watch=false`

**Checkpoint**: User Story 3 components work independently with full keyboard & overlay lifecycle support.

---

## Phase 6: User Story 4 — Specialized Numeric & Verification Inputs (Priority: P4)

**Goal**: Deliver `Input OTP` (multi-slot digit/character entry with paste & backspace) and `Slider` (single-thumb and multi-thumb range `number[]` with pointer & keyboard support).

**Independent Test**: Run Vitest specs for `Input OTP` (typing, paste distribution, pattern filtering, backspace) and `Slider` (single/multi-thumb clamping, `step`, `Home`/`End`/`PageUp`/`PageDown`, vertical orientation).

### Tests for User Story 4

- [x] T033 [P] [US4] Write Vitest unit tests for `LkInputOtp` (`maxLength`, auto-advance, backspace, clipboard paste, pattern filter, Signal Forms + CVA) in `projects/lk/src/lib/components/input-otp/input-otp.spec.ts`
- [x] T034 [P] [US4] Write Vitest unit tests for `LkSlider` (single & multi-thumb `number[]`, `min`/`max`/`step` clamping, thumb non-crossover, keyboard keys, vertical orientation, Signal Forms + CVA) in `projects/lk/src/lib/components/slider/slider.spec.ts`

### Implementation for User Story 4

- [x] T035 [P] [US4] Implement `LkInputOtp` (`lk-input-otp`, `lk-input-otp-group`, `lk-input-otp-slot`, `lk-input-otp-separator`) in `projects/lk/src/lib/components/input-otp/input-otp.ts` and `index.ts` (ref `.ref/ui/apps/v4/registry/new-york-v4/ui/input-otp.tsx`)
- [x] T036 [P] [US4] Implement `LkSlider` (`lk-slider`) supporting single and multi-thumb `number[]` with pointer drag, track click, and full keyboard navigation in `projects/lk/src/lib/components/slider/slider.ts` and `index.ts` (ref `.ref/ui/apps/v4/registry/new-york-v4/ui/slider.tsx`)
- [x] T037 [US4] Verify all US4 unit tests pass via `ng test lk --watch=false`

**Checkpoint**: All 14 Stage 2 components are implemented and unit-tested.

---

## Phase 7: User Story 5 — Public Exports & NgDoc Showcase (Priority: P5)

**Goal**: Export all 14 Stage 2 components from `projects/lk/src/public-api.ts` and add NgDoc pages with live interactive demos in `projects/docs/src/app/docs/components/`.

**Independent Test**: `ng build lk` and `ng build docs` both succeed with 0 errors.

- [x] T038 [US5] Export all 14 Stage 2 component barrels and form-control utilities from `projects/lk/src/public-api.ts`
- [x] T039 [P] [US5] Create NgDoc page + live demos for `Input`, `Input Group`, `Input OTP`, and `Textarea` in `projects/docs/src/app/docs/components/{input,input-group,input-otp,textarea}/`
- [x] T040 [P] [US5] Create NgDoc page + live demos for `Checkbox`, `Radio Group`, `Switch`, and `Native Select` in `projects/docs/src/app/docs/components/{checkbox,radio-group,switch,native-select}/`
- [x] T041 [P] [US5] Create NgDoc page + live demos for `Select`, `Slider`, `Toggle`, and `Toggle Group` in `projects/docs/src/app/docs/components/{select,slider,toggle,toggle-group}/`
- [x] T042 [P] [US5] Create NgDoc page + live demos for `Field` and `Form` (covering both Signal Forms and Reactive Forms) in `projects/docs/src/app/docs/components/{field,form}/`

**Checkpoint**: Library exports and all 14 NgDoc documentation pages are complete.

---

## Phase 8: Polish, Accessibility & Final Verification

**Purpose**: Cross-cutting builds, WCAG 2.2 AA verification, governance artifacts, and roadmap tracking.

- [x] T043 Run `ng build lk`, `ng test lk --watch=false`, and `ng build docs` via `terminal-runner`
- [x] T044 Run `buddhi scripts contrast` / MCP `check_contrast` on form borders, focus rings, and error states in light and `.dark` modes
- [x] T045 Run `buddhi scripts verify-a11y` via `terminal-runner` and update `A11Y-DECISIONS.md` and `REPORT.md`
- [x] T046 Dispatch an unprimed verification subagent (`fresh-context`) to audit Stage 2 accessibility and behavioral compliance
- [x] T047 Mark Stage 2 components complete in `.buddhi/COMPONENTS.md` and refresh `.buddhi/docs/` / code graph if needed

---

## Dependencies & Execution Order

- **Phase 1 (Setup)** → **Phase 2 (Foundational)** → **Phases 3–6 (US1–US4)** → **Phase 7 (Exports & NgDoc)** → **Phase 8 (Final Verification)**.
- Within each user story, test tasks (`[P]`) are written alongside or before component implementation and verified at the story checkpoint before advancing.
- Components within each story marked `[P]` touch independent directories and can be implemented in parallel.
