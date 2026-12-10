import { Component, signal } from '@angular/core';
import { LucideGalleryVerticalEnd } from '@lucide/angular';
import {
  LkButton,
  LkCard,
  LkCardContent,
  LkCardDescription,
  LkCardHeader,
  LkCardTitle,
  LkField,
  LkFieldDescription,
  LkFieldGroup,
  LkFieldLabel,
  LkIcon,
  LkInput,
} from 'lk';

@Component({
  selector: 'app-signup-03',
  imports: [
    LkButton,
    LkCard,
    LkCardContent,
    LkCardDescription,
    LkCardHeader,
    LkCardTitle,
    LkField,
    LkFieldDescription,
    LkFieldGroup,
    LkFieldLabel,
    LkIcon,
    LkInput,
  ],
  template: `
    <main class="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
      <div class="flex w-full max-w-sm flex-col gap-6">
        <a href="#home" (click)="$event.preventDefault()" class="flex items-center gap-2 self-center font-medium">
          <div class="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <lk-icon [icon]="BrandIcon" class="size-4" />
          </div>
          Acme Inc.
        </a>
        <lk-card>
          <lk-card-header class="text-center">
            <lk-card-title>
              <h1 class="text-xl font-semibold">Create your account</h1>
            </lk-card-title>
            <lk-card-description>
              Enter your email below to create your account
            </lk-card-description>
          </lk-card-header>
          <lk-card-content>
            <form (submit)="onSubmit($event)">
              <lk-field-group>
                <lk-field>
                  <label lkFieldLabel for="signup03-name">Full Name</label>
                  <input
                    lkInput
                    id="signup03-name"
                    type="text"
                    autocomplete="name"
                    placeholder="John Doe"
                    required
                  />
                </lk-field>
                <lk-field>
                  <label lkFieldLabel for="signup03-email">Email</label>
                  <input
                    lkInput
                    id="signup03-email"
                    type="email"
                    autocomplete="email"
                    placeholder="m@example.com"
                    required
                  />
                </lk-field>
                <div class="grid grid-cols-2 gap-4">
                  <lk-field>
                    <label lkFieldLabel for="signup03-password">Password</label>
                    <input
                      lkInput
                      id="signup03-password"
                      type="password"
                      autocomplete="new-password"
                      minlength="8"
                      required
                    />
                  </lk-field>
                  <lk-field>
                    <label lkFieldLabel for="signup03-confirm">Confirm Password</label>
                    <input
                      lkInput
                      id="signup03-confirm"
                      type="password"
                      autocomplete="new-password"
                      minlength="8"
                      required
                    />
                  </lk-field>
                </div>
                <p lkFieldDescription>Must be at least 8 characters long.</p>
                <lk-field>
                  <button lkButton type="submit" class="w-full">Create Account</button>
                  <lk-field-description class="text-center">
                    Already have an account?
                    <a href="#signin" (click)="$event.preventDefault()">Sign in</a>
                  </lk-field-description>
                </lk-field>
                @if (submitted()) {
                  <p role="status" class="text-center text-sm text-muted-foreground">
                    Account creation submitted.
                  </p>
                }
              </lk-field-group>
            </form>
          </lk-card-content>
        </lk-card>
        <p class="px-6 text-center text-xs text-muted-foreground">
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
export class Signup03Component {
  protected readonly BrandIcon = LucideGalleryVerticalEnd;
  protected readonly submitted = signal(false);

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.submitted.set(true);
  }
}
