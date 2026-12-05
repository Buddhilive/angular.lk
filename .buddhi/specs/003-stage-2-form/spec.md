# Feature Specification: Stage 2 — Form Controls & Inputs (14 Components)

**Feature Branch**: `003-stage-2-form`

**Created**: 2026-12-04

**Status**: Draft

**Input**: User description: "Stage 2 — Form Controls & Inputs (14 Components) as specified in .buddhi/COMPONENTS.md, referring to Shadcn project at .ref/ui"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Core Text & Native Choice Controls (Priority: P1)

Application developers can build complete, accessible data-entry forms using the six core native-first controls: **Input** (`#13`), **Textarea** (`#16`), **Checkbox** (`#17`), **Radio Group** (`#18`), **Switch** (`#19`), and **Native Select** (`#20`). Each control wraps or enhances native HTML elements (`<input>`, `<textarea>`, `<input type="checkbox">`, `<input type="radio">`, `<button role="switch">`, `<select>`), adopts `DESIGN.md` `oklch` semantic tokens, and works seamlessly with both Angular 22 Signal Forms (`model()` / `[formField]`) and Reactive/Template-driven Forms (`ControlValueAccessor` / `ngModel`).

**Why this priority**: These six controls cover the majority of everyday form inputs and establish the shared `model()` + `ControlValueAccessor` + `aria-invalid` + `:focus-visible` architecture that all remaining Stage 2 components build upon. Implementing this slice alone yields a viable, shippable form-control MVP.

**Independent Test**: Can be fully tested in isolation by rendering each of the six controls in a test harness and NgDoc demo bound to both a Signal Form and a Reactive `FormGroup`, verifying two-way value updates, disabled/readonly/invalid states, keyboard interaction, and `ng test lk --watch=false` pass.

**Acceptance Scenarios**:

1. **Given** an `input[lkInput]` or `textarea[lkTextarea]` bound to a Signal Form field or `FormControl`, **When** the user types text or programmatic value changes occur, **Then** the bound model/control updates synchronously and reflects `disabled` and `aria-invalid` states with `--destructive` / `--ring` styling.
2. **Given** a `Checkbox` (`checked` + `indeterminate` states) or `Switch` (`role="switch"`, `aria-checked`), **When** the user clicks or presses `Space`, **Then** the boolean `model()` and form control value toggle, and visual indicator/thumb state updates immediately.
3. **Given** a `Radio Group` with multiple radio items, **When** the user selects an item by click or arrow keys, **Then** only that item is checked, the group `model()` emits its value, and disabled items are skipped.
4. **Given** a `select[lkNativeSelect]` with `<option>` / `<optgroup>` elements, **When** the user changes selection, **Then** the bound value updates and the styled native `<select>` maintains native mobile/OS picker behavior and `size` variants.

---

### User Story 2 - Field Composition, Validation & Form Bridge (Priority: P2)

Developers can structure accessible forms with **Field** (`#25`), decorate inputs with **Input Group** (`#14`), and wire validation state and error messages cleanly through **Form** (`#26`). `Field` provides semantic grouping (`<fieldset>`, `<legend>`, label, description, error, separator) with automatic `id` / `aria-describedby` / `aria-invalid` coordination. `Input Group` composes `<input>` or `<textarea>` with leading/trailing text, icons, buttons, and keyboard hints (`Kbd`). `Form` bridges both `@angular/forms/signals` and `@angular/forms` (`ReactiveFormsModule`) to display validation feedback consistently.

**Why this priority**: Real-world forms require labels, helper descriptions, validation errors, and input addons (search icons, currency prefixes, password toggles, inline submit buttons). Building this layer right after core controls makes every form production-ready.

**Independent Test**: Can be tested independently by composing a multi-field form using `Field`, `Input Group`, and `Form` directives with required/minlength/pattern validators in both Signal Forms and Reactive Forms, verifying `aria-describedby` linkage and error announcement on touch/submit.

**Acceptance Scenarios**:

1. **Given** a `Field` containing a label, control, description, and error slot, **When** the field enters an invalid state, **Then** the error message renders with `role="alert"` (or live region semantics) and the control receives `aria-invalid="true"` and `aria-describedby` pointing to the description and error IDs.
2. **Given** an `Input Group` with inline-start/inline-end/block-start/block-end addons and an input or textarea, **When** the user clicks an addon or focuses the inner control, **Then** the outer group displays unified focus-ring styling (`:has(:focus-visible)`) and clicking non-button addons focuses the inner input.
3. **Given** a `Form` bridge bound to either a Signal Form or Reactive `FormGroup`, **When** validation errors exist on a touched or submitted control, **Then** `Form` helpers surface the matching validation message without duplicating boilerplate.

---

### User Story 3 - Interactive Selection & Toggle Controls (Priority: P3)

Developers can present rich custom-styled single-select dropdowns using **Select** (`#21`) and interactive pressable actions/segmented options using **Toggle** (`#23`) and **Toggle Group** (`#24`). `Select` uses `@angular/cdk/overlay` and `@angular/cdk/listbox` to provide portal-rendered dropdowns with option groups, labels, separators, scroll-up/scroll-down indicators, and keyboard typeahead. `Toggle` and `Toggle Group` use native `<button>` elements with `aria-pressed`, `cva` variants (`default`, `outline`), sizes, and roving tabindex for single or multiple selection.

**Why this priority**: Custom dropdowns and toggle toolbars are high-value interactive controls that go beyond native HTML capabilities (requiring CDK overlay positioning and roving keyboard focus), but core forms are already usable without them.

**Independent Test**: Can be tested independently by opening `Select` via click or `Enter`/`Space`/`ArrowDown`, navigating grouped items via arrow keys and typeahead, selecting an option, and verifying single/multiple `Toggle Group` selection and roving focus.

**Acceptance Scenarios**:

1. **Given** a `Select` trigger button, **When** the user activates it via click or keyboard (`Enter`, `Space`, `ArrowDown`), **Then** the CDK overlay opens aligned to the trigger, focus moves to the active or first enabled option, and `Escape` or outside click closes it while restoring focus to the trigger.
2. **Given** an open `Select` with groups, labels, and disabled options, **When** the user presses `ArrowUp`/`ArrowDown` or types characters, **Then** disabled options are skipped, typeahead highlights matching options, and `Enter`/`Space` commits the selection to the `model()` and `ControlValueAccessor`.
3. **Given** a `Toggle` button, **When** activated, **Then** `aria-pressed` and its boolean `model()` toggle between `true` and `false`.
4. **Given** a `Toggle Group` in `single` or `multiple` mode, **When** the user navigates with `ArrowLeft`/`ArrowRight` (or `ArrowUp`/`ArrowDown` in vertical orientation) and presses `Enter`/`Space`, **Then** roving tabindex moves focus between enabled items and updates either a single value or array of selected values.

---

### User Story 4 - Specialized Numeric & Verification Inputs (Priority: P4)

Developers can capture one-time verification codes with **Input OTP** (`#15`) and numeric or range values with **Slider** (`#22`). `Input OTP` renders configurable character/digit slots backed by keyboard navigation, backspace/delete handling, and clipboard paste distribution. `Slider` supports both single-thumb (`[value]` or `[v]` single-element array) and multi-thumb range (`number[]` model) with horizontal/vertical orientation, `min`/`max`/`step` clamping, pointer dragging, and full keyboard navigation.

**Why this priority**: OTP verification and range sliders are specialized inputs needed for authentication and filtering flows, cleanly isolated from the rest of the form suite.

**Independent Test**: Can be tested independently by typing/pasting codes into `Input OTP` (verifying auto-advance, backspace, and `maxLength` completion) and interacting with single-thumb and dual-thumb `Slider` instances via pointer and keyboard events.

**Acceptance Scenarios**:

1. **Given** a 6-slot `Input OTP` (with optional separator groups), **When** the user types digits or pastes a 6-character code from the clipboard, **Then** characters populate sequentially across slots, focus advances automatically, and `Backspace` clears the current/previous slot while moving focus backward.
2. **Given** a single-thumb or multi-thumb `Slider` with `min`, `max`, and `step`, **When** the user drags a thumb or presses `ArrowRight`/`ArrowLeft`/`ArrowUp`/`ArrowDown`/`Home`/`End`/`PageUp`/`PageDown`, **Then** the active thumb value updates clamped to `[min, max]` and adjacent thumb bounds, and emits the updated `number[]` (or single number) via `model()` and `ControlValueAccessor`.

---

### User Story 5 - Library Exports, NgDoc Showcase & Automated Verification (Priority: P5)

Library consumers and contributors can import all 14 Stage 2 components from `lk` (`projects/lk/src/public-api.ts`), inspect live interactive examples and auto-generated API docs in `projects/docs` (NgDoc), and verify all components via automated unit tests and production builds.

**Why this priority**: Documentation, public exports, and passing tests are required to ship Stage 2 as a complete, maintainable milestone matching Stage 1 quality.

**Independent Test**: Can be verified by running `ng build lk`, `ng build docs`, and `ng test lk --watch=false`, confirming zero build errors and 100% passing unit tests across all 14 component suites.

**Acceptance Scenarios**:

1. **Given** the `projects/lk` workspace, **When** `ng build lk` and `ng test lk --watch=false` are executed, **Then** all 14 Stage 2 components compile cleanly, export from `public-api.ts`, and pass their Vitest unit test suites.
2. **Given** the `projects/docs` NgDoc app, **When** `ng build docs` is executed, **Then** each of the 14 Stage 2 components has an NgDoc page with live demos covering variants, Signal Forms, Reactive Forms, and accessibility states.

---

### Edge Cases

- **Disabled & Readonly Propagation**: Disabling a parent `FormGroup`, `Field`, or `Radio Group` / `Toggle Group` / `Slider` must propagate disabled state (`disabled`, `aria-disabled`, `data-disabled`) to child items and block user interaction and keyboard focus/selection changes.
- **Indeterminate Checkbox**: `Checkbox` must support `indeterminate` state (`aria-checked="mixed"`) independently of `checked` until user interaction resolves it to `true` or `false`.
- **Input OTP Paste & Pattern Filtering**: Pasting text longer than remaining slots truncates cleanly to `maxLength`; pasting or typing characters that fail an optional pattern (e.g., digits-only) must be ignored without corrupting existing slots.
- **Slider Multi-Thumb Collision**: In multi-thumb `Slider`, dragging or keyboard-moving one thumb must not cross past an adjacent thumb (or must respect `minStepsBetweenThumbs`), and `min >= max` or `step <= 0` must degrade safely without infinite loops or `NaN`.
- **Select Portal & Viewport Constraints**: Opening `Select` near viewport edges must reposition cleanly via `@angular/cdk/overlay` flexible positioning, handle empty option lists gracefully, and clean up overlay refs on component destroy.
- **Textarea Auto-Resize & Input Types**: `Input` with `type="file"` must style the file selector button cleanly; `Textarea` optional auto-resize must not cause layout thrashing or break explicit `rows` / CSS `min-height`.
- **SSR / Non-Browser Safety**: Components using DOM measurements, `ResizeObserver`, or `document` (e.g., `Select`, `Slider`, `Input OTP`) must guard browser-only APIs so SSR/prerendering in `docs` does not throw.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide all 14 Stage 2 components/directives in `projects/lk/src/lib/components/` and export them from `projects/lk/src/public-api.ts`:
  1. `Input` (`input[lkInput]`)
  2. `Input Group` (`lk-input-group` + addon/input/textarea/button/text sub-parts)
  3. `Input OTP` (`lk-input-otp` + group/slot/separator sub-parts)
  4. `Textarea` (`textarea[lkTextarea]`)
  5. `Checkbox` (`lk-checkbox`)
  6. `Radio Group` (`lk-radio-group` + `lk-radio-group-item`)
  7. `Switch` (`lk-switch`)
  8. `Native Select` (`select[lkNativeSelect]` + option/optgroup support)
  9. `Select` (`lk-select` + trigger/value/content/group/label/item/separator/scroll-button sub-parts using `@angular/cdk/overlay` & `@angular/cdk/listbox`)
  10. `Slider` (`lk-slider` supporting single-thumb and multi-thumb range `number[]`)
  11. `Toggle` (`button[lkToggle]` / `lk-toggle` with `cva` variants and sizes)
  12. `Toggle Group` (`lk-toggle-group` + `lk-toggle-group-item` supporting `single` and `multiple` modes)
  13. `Field` (`lk-field` + set/legend/group/label/content/title/description/error/separator sub-parts)
  14. `Form` (Signal Forms & Reactive Forms bridge directives/components for field state, labels, descriptions, and validation messages)
- **FR-002**: Every value-bearing Stage 2 control (`Input`, `Input OTP`, `Textarea`, `Checkbox`, `Radio Group`, `Switch`, `Native Select`, `Select`, `Slider`, `Toggle`, `Toggle Group`) MUST expose Angular 22 signal `model()` APIs compatible with Signal Forms (`@angular/forms/signals`) AND implement `ControlValueAccessor` (`NG_VALUE_ACCESSOR`) for Reactive Forms and `ngModel`.
- **FR-003**: All components MUST follow Angular 22 idioms: standalone by default (no explicit `standalone: true` or `OnPush`), signal-based `input()`, `output()`, `model()`, `computed()`, `inject()`, `host` bindings, native control flow (`@if`, `@for`, `@switch`), and `cn(...)` class merging — with zero `ngClass` or `ngStyle`.
- **FR-004**: All components MUST style using `DESIGN.md` semantic `oklch` CSS variables (`--background`, `--foreground`, `--border`, `--input`, `--ring`, `--destructive`, `--primary`, `--muted`, `--accent`, etc.) so light/dark mode and theme presets work automatically without hardcoded colors.
- **FR-005**: **Accessibility (A11Y — WCAG 2.2 AA / EN 301 549)**:
  - All controls MUST be fully keyboard-operable (Tab/Shift+Tab, Space/Enter activation, Arrow keys for Radio Group, Select, Slider, and Toggle Group, Home/End/PageUp/PageDown for Slider, Backspace/Arrow navigation for Input OTP).
  - All controls MUST preserve an unbroken `:focus-visible` ring using `--ring` (`2px` outline/ring) and meet WCAG 2.2 AA contrast ratios (4.5:1 normal text, 3:1 UI components/focus indicators) verified via `check_contrast` / `verify-a11y`.
  - All controls MUST expose accurate ARIA roles, states, and properties (`role="switch"`, `aria-checked` including `"mixed"` for indeterminate checkbox, `aria-pressed` for toggles, `aria-invalid`, `aria-describedby` linking labels/descriptions/errors, `aria-valuemin`/`aria-valuemax`/`aria-valuenow` for slider thumbs, `role="radiogroup"`/`role="radio"`, `role="listbox"`/`role="option"`).
  - Reference `.agents/skills/a11y/SKILL.md` and its component guides during planning and implementation.
- **FR-006**: Every Stage 2 component MUST have Vitest unit tests (`*.spec.ts`) in `projects/lk` and an NgDoc documentation page (`ng-doc.page.ts` + `index.md` + live Angular demos) in `projects/docs`.

### Key Entities

- **Form Control Value Contract**: Common dual-binding surface (`model()` signal + `ControlValueAccessor` `writeValue` / `registerOnChange` / `registerOnTouched` / `setDisabledState`) shared across all value-bearing Stage 2 controls.
- **Field Context / ID Registry**: Generated unique IDs per `Field` instance linking control `id`, `<label [for]>`, description IDs, and error IDs into `aria-describedby` and `aria-invalid`.
- **Select Option & Overlay State**: Represents option values, labels, disabled flags, group membership, and CDK overlay open/active-descendant state for `Select`.
- **Slider Thumb State**: Represents ordered numeric values (`number[]`), `min`, `max`, `step`, `orientation`, and active thumb index during pointer or keyboard interaction.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All 14 Stage 2 components are implemented, exported from `projects/lk/src/public-api.ts`, and `ng build lk` completes with 0 errors and 0 warnings.
- **SC-002**: `ng test lk --watch=false` passes 100% of unit tests covering value binding (Signal Forms + Reactive Forms), disabled/invalid states, keyboard navigation, and edge cases for all 14 components.
- **SC-003**: `ng build docs` completes with 0 errors, and all 14 components have dedicated NgDoc pages with interactive demos in `projects/docs`.
- **SC-004**: Static accessibility verification (`buddhi scripts verify-a11y`) and color contrast checks (`check_contrast`) pass with 0 WCAG 2.2 AA violations across all 14 components in both light and dark themes.
- **SC-005**: Every component's visual appearance, variants, and interactive behavior achieve parity with its corresponding `.ref/ui/apps/v4/registry/new-york-v4/ui/*.tsx` Shadcn v4 reference.

## Assumptions

- Stage 0 (core utilities `cn()`, `cva`, `tokens.css`, `themes.css`, `presets.css`, `mobile.service.ts`, `theme.service.ts`) and Stage 1 (`Button`, `Label`, `Separator`, `Kbd`, `Spinner`, `Icon`, etc.) are already implemented and available for composition (e.g., `LkLabel`, `LkButton`, `LkKbd`, `LkSpinner`, `LkSeparator`).
- `@angular/cdk` (`^22.3.2`) and `@angular/forms` (`^22.3.0`, including `@angular/forms/signals`) are already installed in the workspace and can be used directly.
- Filterable/searchable multi-select (`Combobox`) is out of scope for Stage 2 and remains in Stage 5 (`#53`).
