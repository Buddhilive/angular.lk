import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
} from '@angular/forms';
import { LucideCheck } from '@lucide/angular';
import {
  LkButton,
  LkCard,
  LkCardContent,
  LkCardDescription,
  LkCardFooter,
  LkCardHeader,
  LkCardTitle,
  LkField,
  LkFieldError,
  LkFieldGroup,
  LkFieldLabel,
  LkIcon,
  LkInputGroup,
  LkInputGroupAddon,
  LkInputGroupInput,
  LkProgress,
} from 'lk';

const PASSWORD_REQUIREMENTS = [
  { id: 'length', label: 'At least 8 characters', test: (v: string) => v.length >= 8 },
  { id: 'lowercase', label: 'One lowercase letter', test: (v: string) => /[a-z]/.test(v) },
  { id: 'uppercase', label: 'One uppercase letter', test: (v: string) => /[A-Z]/.test(v) },
  { id: 'number', label: 'One number', test: (v: string) => /\d/.test(v) },
  {
    id: 'special',
    label: 'One special character',
    test: (v: string) => /[!@#$%^&*(),.?":{}|<>]/.test(v),
  },
] as const;

function passwordValidator(control: AbstractControl<string>): ValidationErrors | null {
  const value = control.value || '';
  const failed = PASSWORD_REQUIREMENTS.find((req) => !req.test(value));
  return failed ? { passwordRequirement: failed.label } : null;
}

@Component({
  selector: 'app-form-rhf-password',
  imports: [
    ReactiveFormsModule,
    LkButton,
    LkCard,
    LkCardContent,
    LkCardDescription,
    LkCardFooter,
    LkCardHeader,
    LkCardTitle,
    LkField,
    LkFieldError,
    LkFieldGroup,
    LkFieldLabel,
    LkIcon,
    LkInputGroup,
    LkInputGroupAddon,
    LkInputGroupInput,
    LkProgress,
  ],
  template: `
    <lk-card class="w-full sm:max-w-md">
      <lk-card-header class="border-b">
        <lk-card-title>Create Password</lk-card-title>
        <lk-card-description>Choose a strong password to secure your account.</lk-card-description>
      </lk-card-header>
      <lk-card-content>
        <form id="form-rhf-password" [formGroup]="form" (ngSubmit)="onSubmit()">
          <lk-field-group>
            <lk-field [invalid]="isInvalid()">
              <label lkFieldLabel for="form-rhf-password-input">Password</label>
              <lk-input-group>
                <input
                  lkInputGroupInput
                  id="form-rhf-password-input"
                  formControlName="password"
                  type="password"
                  placeholder="Enter your password"
                  [attr.aria-invalid]="isInvalid()"
                  autocomplete="new-password"
                />
                <lk-input-group-addon align="inline-end">
                  <lk-icon
                    [icon]="checkIcon"
                    size="sm"
                    [class]="allRequirementsMet() ? 'text-green-500' : 'text-muted-foreground'"
                  />
                </lk-input-group-addon>
              </lk-input-group>

              <div class="space-y-2">
                <lk-progress [value]="strengthPercentage()" />
                <div class="space-y-1.5">
                  @for (req of requirements; track req.id) {
                    <div class="flex items-center gap-2 text-sm">
                      <lk-icon
                        [icon]="checkIcon"
                        size="sm"
                        [class]="req.test(passwordValue()) ? 'text-green-500' : 'text-muted-foreground'"
                      />
                      <span
                        [class]="
                          req.test(passwordValue()) ? 'text-foreground' : 'text-muted-foreground'
                        "
                      >
                        {{ req.label }}
                      </span>
                    </div>
                  }
                </div>
              </div>

              @if (isInvalid()) {
                <lk-field-error>Password does not meet all security requirements.</lk-field-error>
              }
            </lk-field>
          </lk-field-group>
        </form>
        @if (submitted()) {
          <p class="mt-4 text-sm text-emerald-600 dark:text-emerald-400" role="status">
            Password accepted.
          </p>
        }
      </lk-card-content>
      <lk-card-footer class="border-t">
        <lk-field>
          <button lkButton type="submit" form="form-rhf-password">Create Password</button>
          <button lkButton type="button" variant="outline" (click)="onReset()">Reset</button>
        </lk-field>
      </lk-card-footer>
    </lk-card>
  `,
})
export class FormRhfPasswordComponent {
  private readonly fb = inject(FormBuilder);
  protected readonly checkIcon = LucideCheck;
  protected readonly requirements = PASSWORD_REQUIREMENTS;

  readonly form = this.fb.nonNullable.group({
    password: ['', [passwordValidator]],
  });

  readonly passwordValue = toSignal(this.form.controls.password.valueChanges, { initialValue: '' });
  readonly submitted = signal(false);

  readonly metCount = computed(
    () => this.requirements.filter((r) => r.test(this.passwordValue())).length,
  );
  readonly strengthPercentage = computed(() => (this.metCount() / this.requirements.length) * 100);
  readonly allRequirementsMet = computed(() => this.metCount() === this.requirements.length);

  isInvalid(): boolean {
    const c = this.form.controls.password;
    return c.invalid && (c.touched || c.dirty);
  }

  onSubmit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.submitted.set(true);
  }

  onReset(): void {
    this.form.reset();
    this.submitted.set(false);
  }
}
