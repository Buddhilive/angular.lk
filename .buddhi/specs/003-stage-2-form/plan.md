# Implementation Plan: Stage 2 — Form Controls & Inputs (14 Components)

**Branch**: `003-stage-2-form` | **Date**: 2026-12-04 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `.buddhi/specs/003-stage-2-form/spec.md`

## Summary

Implement all 14 Stage 2 Form Controls & Inputs (`Input`, `Input Group`, `Input OTP`, `Textarea`, `Checkbox`, `Radio Group`, `Switch`, `Native Select`, `Select`, `Slider`, `Toggle`, `Toggle Group`, `Field`, `Form`) in `projects/lk`, matching `.ref/ui/apps/v4/registry/new-york-v4/ui/` parity while following Angular 22 idioms.

- **Native-first + CDK fallback**: Pure directives on native `<input>`, `<textarea>`, `<select>`, and `<button>` where native semantics suffice; `@angular/cdk/overlay` + `@angular/cdk/listbox` for `Select`; custom pointer/keyboard thumb handling for multi-thumb `Slider` and multi-slot `Input OTP`.
- **Dual Form Integration**: Native element directives (`lkInput`, `lkTextarea`, `lkNativeSelect`) inherit Angular's built-in `FormField` (Signal Forms) and `DefaultValueAccessor` / `SelectControlValueAccessor` (Reactive/Template-driven Forms). Custom components (`LkCheckbox`, `LkRadioGroup`, `LkSwitch`, `LkSelect`, `LkSlider`, `LkInputOtp`, `LkToggle`, `LkToggleGroup`) implement Angular 22 `FormValueControl<T>` / `FormCheckboxControl` (`model()` signals) **and** `ControlValueAccessor` (`NG_VALUE_ACCESSOR`).
- **Accessibility & Documentation**: Full WCAG 2.2 AA compliance (`DESIGN.md` `oklch` tokens, `:focus-visible` ring, `aria-describedby` / `aria-invalid` field wiring), Vitest unit tests (`ng test lk --watch=false`), and NgDoc documentation pages with live demos in `projects/docs`.

## Technical Context

**Language/Version**: TypeScript ~6.0.2 / Angular 22.3.x (standalone & `OnPush` by default)

**Primary Dependencies**: `@angular/core`, `@angular/common`, `@angular/forms` (including `@angular/forms/signals`), `@angular/cdk` (`overlay`, `listbox`, `a11y`), `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-angular`

**Storage**: N/A

**Testing**: Vitest 5 (`ng test lk --watch=false`) with Angular `TestBed` and `jsdom`

**Target Platform**: Modern browsers (desktop + mobile) with SSR/prerendering safety (`isPlatformBrowser` / `afterNextRender` guards for DOM APIs)

**Project Type**: Angular multi-project workspace (`projects/lk` component library + `projects/docs` NgDoc site)

**Performance Goals**: Zero layout thrashing on auto-resizing `Textarea` or `Slider` pointer drag; zero memory leaks from CDK overlays (`DestroyRef` cleanup)

**Constraints**:
- Zero `ngClass` or `ngStyle`; use `class` / `style` host bindings with `cn(...)`
- Do not set `standalone: true` or `changeDetection: ChangeDetectionStrategy.OnPush` explicitly (both are defaults)
- Zero hardcoded hex/RGB colors; use `DESIGN.md` semantic CSS variables (`--border`, `--input`, `--ring`, `--destructive`, etc.)
- WCAG 2.2 AA contrast & keyboard operability across light and `.dark` themes

**Scale/Scope**: 14 library components/directives + unit test suites + 14 NgDoc pages with interactive demos

## AGENTS.md & DESIGN.md Compliance Check

*GATE: Must pass before implementation.*

- [x] **Project build & test commands adhered to**: `ng build lk`, `ng build docs`, `ng test lk --watch=false`
- [x] **Architectural constraints respected**: Native HTML elements first, `@angular/cdk` fallback only for `Select` (overlay/listbox) and `Slider` multi-thumb; Angular 22 signals (`input()`, `output()`, `model()`, `computed()`, `inject()`); Signal Forms + `ControlValueAccessor`
- [x] **No unapproved external dependencies introduced**: `@angular/cdk` and `@angular/forms` are already installed in root `package.json`; add `@angular/cdk` and `@angular/forms` to `projects/lk/package.json` `peerDependencies`
- [x] **DESIGN.md compliance**: All components use `oklch` semantic tokens (`projects/lk/src/styles/tokens.css`), hairline `1px` borders, `--radius` scale, and unbroken `:focus-visible` `--ring` outlines

## Architectural Design & Trade-Offs

### 1. Dual Form Binding Strategy (`@angular/forms/signals` + `ControlValueAccessor`)

- **Native-wrapped directives** (`input[lkInput]`, `textarea[lkTextarea]`, `select[lkNativeSelect]`):
  - Do **not** register `NG_VALUE_ACCESSOR` so Angular's built-in `DefaultValueAccessor`, `SelectControlValueAccessor`, and Signal Forms `FormField` bind directly to the native DOM element without conflicts.
- **Custom value components**:
  - **Boolean toggle controls** (`LkCheckbox`, `LkSwitch`, `LkToggle`): Implement `FormCheckboxControl` (`checked = model<boolean>(false)`) + `ControlValueAccessor` (`writeValue`, `registerOnChange`, `registerOnTouched`, `setDisabledState`). `LkCheckbox` additionally supports `indeterminate = model<boolean>(false)`.
  - **Value controls** (`LkRadioGroup`, `LkSelect`, `LkSlider`, `LkInputOtp`, `LkToggleGroup`): Implement `FormValueControl<T>` (`value = model<T>(...)`) + `ControlValueAccessor`.
  - **Shared CVA / Disabled / Touched helper**: Extract a small reusable utility/base pattern in `projects/lk/src/lib/utils/form-control.ts` (or a lightweight `cvaCallbacks` helper) so every custom control avoids duplicating `onChange` / `onTouched` / `disabled` signal synchronization.

### 2. Three Architectural Lenses

- **Fewest-slices**: Ship in priority order matching `spec.md` — P1 native/core controls (`Input`, `Textarea`, `Checkbox`, `RadioGroup`, `Switch`, `NativeSelect`), then P2 composition (`Field`, `InputGroup`, `Form`), then P3 interactive CDK/roving controls (`Select`, `Toggle`, `ToggleGroup`), then P4 specialized (`InputOtp`, `Slider`), then P5 docs & verification.
- **Risk-first**:
  1. *Signal Forms + CVA coexistence*: Validate early in P1 tests that binding `[formField]`, `[formControl]`, `[(ngModel)]`, and `[(value)]`/`[(checked)]` all work cleanly on the same component without `NG_VALUE_ACCESSOR` collisions.
  2. *CDK Overlay & SSR*: Guard `Select` overlay creation and `InputOtp`/`Slider` DOM measurements with `isPlatformBrowser` and clean up `OverlayRef` via `DestroyRef`.
  3. *Slider multi-thumb bounds*: Clamp values to `[min, max]`, snap to `step`, and prevent thumb crossover (`minStepsBetweenThumbs`).
- **Seam-quality**:
  - `LkField` provides an `InjectionToken<LkFieldContext>` (`LK_FIELD_CONTEXT`) exposing generated `controlId`, `descriptionId`, `errorId`, and `invalid` state so any child `lkInput`, `lkTextarea`, `lkNativeSelect`, `lk-select`, etc. can optionally inject it to wire `id`, `aria-describedby`, and `aria-invalid` without coupling `Field` to Reactive Forms or Signal Forms.
  - `LkForm` provides thin bridge directives/components (`LkFormField`, `LkFormMessage`, `LkFormDescription`, `LkFormLabel`) that read errors from either Signal Forms `FieldState` or Reactive Forms `NgControl`.

## Accessibility Strategy (WCAG 2.2 AA / EN 301 549)

- **Compliance Profile**: **Standard (AA)** — 4.5:1 normal text contrast, 3:1 UI component/focus-ring contrast, 24×24px minimum target size (44×44px recommended for touch controls).
- **Component A11Y Contracts** (per `.agents/skills/a11y/references/guide-form-controls.md` and `guide-forms.md`):
  - **Checkbox**: Native `<input type="checkbox">` or `role="checkbox"` with `aria-checked="true|false|mixed"`, `Space` toggles, `Enter` does not toggle.
  - **Radio Group**: `role="radiogroup"` + `aria-labelledby` (or `<fieldset>`/`<legend>`), single `Tab` stop, `ArrowUp`/`ArrowDown`/`ArrowLeft`/`ArrowRight` move and select, skipping disabled items.
  - **Switch**: `<button type="button" role="switch" [attr.aria-checked]="checked()">`, label names the setting (never flips with state), `Space`/`Enter` toggles.
  - **Native Select**: Native `<select>` with explicit `<label>` and `<optgroup>` support; never auto-navigates on arrowing.
  - **Select (CDK)**: Trigger `<button role="combobox" [attr.aria-expanded]="open()" aria-haspopup="listbox">`, CDK `CdkListbox` (`role="listbox"`) + `CdkOption` (`role="option"`), typeahead, `Escape` closes and restores focus to trigger.
  - **Slider**: Single/multi-thumb `role="slider"` with `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-valuetext`, `aria-orientation`, and full keyboard support (`ArrowLeft`/`ArrowDown`/`ArrowRight`/`ArrowUp`, `Home`/`End`, `PageUp`/`PageDown`), plus click-on-track (SC 2.5.7).
  - **Toggle / Toggle Group**: Native `<button [attr.aria-pressed]>` (single toggle) and roving tabindex `role="group"` with `ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown` navigation.
  - **Field / Form**: Explicit `<label [for]>`, `aria-describedby` linking description + error, `aria-invalid="true"`, and `role="alert"` on validation errors.
- **Verification & Governance**:
  - Run `buddhi scripts contrast` / MCP `check_contrast` on form borders, error text, and focus rings in light & `.dark` modes.
  - Run `buddhi scripts verify-a11y` via `terminal-runner` before delivery.
  - Record custom `Select` and multi-thumb `Slider` pattern choices in `A11Y-DECISIONS.md` and verification results in `REPORT.md`, with a `fresh-context` unprimed subagent check.

## Project Structure

### Documentation (this feature)

```text
.buddhi/specs/003-stage-2-form/
├── spec.md              # Feature specification
├── plan.md              # This file (/spec-plan output)
└── tasks.md             # Task breakdown (/spec-tasks output)
```

### Source Code (repository root)

```text
projects/lk/
├── package.json                                  # Add @angular/cdk & @angular/forms peerDependencies
└── src/
    ├── public-api.ts                             # Export all 14 Stage 2 components & utilities
    └── lib/
        ├── utils/
        │   └── form-control.ts                   # Shared CVA + signal helper utilities (if needed)
        └── components/
            ├── input/                            # #13 Input (input.ts, input.spec.ts, index.ts)
            ├── input-group/                      # #14 Input Group (input-group.ts, input-group.spec.ts, index.ts)
            ├── input-otp/                        # #15 Input OTP (input-otp.ts, input-otp.spec.ts, index.ts)
            ├── textarea/                         # #16 Textarea (textarea.ts, textarea.spec.ts, index.ts)
            ├── checkbox/                         # #17 Checkbox (checkbox.ts, checkbox.spec.ts, index.ts)
            ├── radio-group/                      # #18 Radio Group (radio-group.ts, radio-group.spec.ts, index.ts)
            ├── switch/                           # #19 Switch (switch.ts, switch.spec.ts, index.ts)
            ├── native-select/                    # #20 Native Select (native-select.ts, native-select.spec.ts, index.ts)
            ├── select/                           # #21 Select (select.ts, select.spec.ts, index.ts)
            ├── slider/                           # #22 Slider (slider.ts, slider.spec.ts, index.ts)
            ├── toggle/                           # #23 Toggle (toggle.ts, toggle.spec.ts, index.ts)
            ├── toggle-group/                     # #24 Toggle Group (toggle-group.ts, toggle-group.spec.ts, index.ts)
            ├── field/                            # #25 Field (field.ts, field.spec.ts, index.ts)
            └── form/                             # #26 Form (form.ts, form.spec.ts, index.ts)

projects/docs/src/app/docs/components/
├── input/                                        # ng-doc.page.ts, index.md, *-demo.component.ts
├── input-group/
├── input-otp/
├── textarea/
├── checkbox/
├── radio-group/
├── switch/
├── native-select/
├── select/
├── slider/
├── toggle/
├── toggle-group/
├── field/
└── form/
```

## Complexity Tracking

| Architectural Choice | Why Needed | Simpler Alternative Rejected Because |
|----------------------|------------|--------------------------------------|
| `@angular/cdk/overlay` + `@angular/cdk/listbox` for `Select` (#21) | Custom option content, groups, separators, scroll indicators, and viewport-aware positioning | Native `<select>` (`#20`) is already provided separately, and browsers cannot style `<option>` popups with custom layouts/icons |
| Custom pointer/keyboard thumb controller for `Slider` (#22) | Multi-thumb range (`number[]`) and vertical orientation | Native `<input type="range">` only supports a single thumb and inconsistent cross-browser vertical styling |
