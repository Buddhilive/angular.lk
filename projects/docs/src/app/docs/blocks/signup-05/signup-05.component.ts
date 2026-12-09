import { Component, signal } from '@angular/core';
import { LucideGalleryVerticalEnd } from '@lucide/angular';
import {
  LkButton,
  LkField,
  LkFieldDescription,
  LkFieldGroup,
  LkFieldLabel,
  LkFieldSeparator,
  LkIcon,
  LkInput,
} from 'lk';

@Component({
  selector: 'app-signup-05',
  imports: [
    LkButton,
    LkField,
    LkFieldDescription,
    LkFieldGroup,
    LkFieldLabel,
    LkFieldSeparator,
    LkIcon,
    LkInput,
  ],
  template: `
    <main class="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10">
      <div class="w-full max-w-sm">
        <form (submit)="onSubmit($event)">
          <lk-field-group>
            <div class="flex flex-col items-center gap-2 text-center">
              <a
                href="#home"
                (click)="$event.preventDefault()"
                class="flex flex-col items-center gap-2 font-medium"
              >
                <div class="flex size-8 items-center justify-center rounded-md">
                  <lk-icon [icon]="BrandIcon" class="size-6" />
                </div>
                <span class="sr-only">Acme Inc.</span>
              </a>
              <h1 class="text-xl font-bold">Welcome to Acme Inc.</h1>
              <lk-field-description>
                Already have an account?
                <a href="#signin" (click)="$event.preventDefault()">Sign in</a>
              </lk-field-description>
            </div>
            <lk-field>
              <label lkFieldLabel for="signup05-email">Email</label>
              <input
                lkInput
                id="signup05-email"
                type="email"
                autocomplete="email"
                placeholder="m@example.com"
                required
              />
            </lk-field>
            <lk-field>
              <button lkButton type="submit" class="w-full">Create Account</button>
            </lk-field>
            <lk-field-separator>Or</lk-field-separator>
            <lk-field class="grid gap-4 sm:grid-cols-2">
              <button lkButton variant="outline" type="button" class="w-full">
                Continue with Apple
              </button>
              <button lkButton variant="outline" type="button" class="w-full">
                Continue with Google
              </button>
            </lk-field>
            @if (submitted()) {
              <p role="status" class="text-center text-sm text-muted-foreground">
                Confirmation email sent.
              </p>
            }
          </lk-field-group>
        </form>
        <p class="mt-6 px-6 text-center text-xs text-muted-foreground">
          By clicking continue, you agree to our
          <a href="#terms" (click)="$event.preventDefault()" class="underline underline-offset-4 hover:text-primary">
            Terms of Service
          </a>
          and
          <a href="#privacy" (click)="$event.preventDefault()" class="underline underline-offset-4 hover:text-primary">
            Privacy Policy
          </a>.
        </p>
      </div>
    </main>
  `,
})
export class Signup05Component {
  protected readonly BrandIcon = LucideGalleryVerticalEnd;
  protected readonly submitted = signal(false);

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.submitted.set(true);
  }
}
