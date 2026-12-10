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
  LkFieldSeparator,
  LkIcon,
  LkInput,
} from 'lk';

@Component({
  selector: 'app-login-03',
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
    LkFieldSeparator,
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
              <h1 class="text-xl font-semibold">Welcome back</h1>
            </lk-card-title>
            <lk-card-description>Login with your Apple or Google account</lk-card-description>
          </lk-card-header>
          <lk-card-content>
            <form (submit)="onSubmit($event)">
              <lk-field-group>
                <lk-field>
                  <button lkButton variant="outline" type="button" class="w-full">
                    Login with Apple
                  </button>
                  <button lkButton variant="outline" type="button" class="w-full">
                    Login with Google
                  </button>
                </lk-field>
                <lk-field-separator>Or continue with</lk-field-separator>
                <lk-field>
                  <label lkFieldLabel for="login03-email">Email</label>
                  <input
                    lkInput
                    id="login03-email"
                    type="email"
                    autocomplete="email"
                    placeholder="m@example.com"
                    required
                  />
                </lk-field>
                <lk-field>
                  <div class="flex items-center">
                    <label lkFieldLabel for="login03-password">Password</label>
                    <a
                      href="#forgot-password"
                      (click)="$event.preventDefault()"
                      class="ml-auto text-sm underline-offset-4 hover:underline"
                    >
                      Forgot your password?
                    </a>
                  </div>
                  <input
                    lkInput
                    id="login03-password"
                    type="password"
                    autocomplete="current-password"
                    required
                  />
                </lk-field>
                <lk-field>
                  <button lkButton type="submit" class="w-full">Login</button>
                  <lk-field-description class="text-center">
                    Don't have an account?
                    <a href="#signup" (click)="$event.preventDefault()">Sign up</a>
                  </lk-field-description>
                </lk-field>
                @if (submitted()) {
                  <p role="status" class="text-center text-sm text-muted-foreground">
                    Sign-in request submitted.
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
export class Login03Component {
  protected readonly BrandIcon = LucideGalleryVerticalEnd;
  protected readonly submitted = signal(false);

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.submitted.set(true);
  }
}
