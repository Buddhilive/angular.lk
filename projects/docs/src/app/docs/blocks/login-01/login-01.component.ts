import { Component, signal } from '@angular/core';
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
  LkInput,
} from 'lk';

@Component({
  selector: 'app-login-01',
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
    LkInput,
  ],
  template: `
    <main class="flex min-h-svh w-full items-center justify-center bg-background p-6 md:p-10">
      <div class="w-full max-w-sm">
        <lk-card>
          <lk-card-header>
            <lk-card-title>
              <h1 class="text-lg font-semibold leading-none tracking-tight">Login to your account</h1>
            </lk-card-title>
            <lk-card-description>
              Enter your email below to login to your account
            </lk-card-description>
          </lk-card-header>
          <lk-card-content>
            <form (submit)="onSubmit($event)">
              <lk-field-group>
                <lk-field>
                  <label lkFieldLabel for="login01-email">Email</label>
                  <input
                    lkInput
                    id="login01-email"
                    type="email"
                    autocomplete="email"
                    placeholder="m@example.com"
                    required
                  />
                </lk-field>
                <lk-field>
                  <div class="flex items-center">
                    <label lkFieldLabel for="login01-password">Password</label>
                    <a
                      href="#forgot-password"
                      (click)="$event.preventDefault()"
                      class="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                    >
                      Forgot your password?
                    </a>
                  </div>
                  <input
                    lkInput
                    id="login01-password"
                    type="password"
                    autocomplete="current-password"
                    required
                  />
                </lk-field>
                <lk-field>
                  <button lkButton type="submit" class="w-full">Login</button>
                  <button lkButton variant="outline" type="button" class="w-full">
                    Login with Google
                  </button>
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
      </div>
    </main>
  `,
})
export class Login01Component {
  protected readonly submitted = signal(false);

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.submitted.set(true);
  }
}
