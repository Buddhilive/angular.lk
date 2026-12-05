import { Component, signal } from '@angular/core';
import {
  LkButton,
  LkCard,
  LkCardContent,
  LkField,
  LkFieldDescription,
  LkFieldGroup,
  LkFieldLabel,
  LkFieldSeparator,
  LkInput,
} from 'lk';

@Component({
  selector: 'app-login-04',
  imports: [
    LkButton,
    LkCard,
    LkCardContent,
    LkField,
    LkFieldDescription,
    LkFieldGroup,
    LkFieldLabel,
    LkFieldSeparator,
    LkInput,
  ],
  template: `
    <main class="flex min-h-svh flex-col items-center justify-center bg-muted p-6 md:p-10">
      <div class="w-full max-w-sm md:max-w-3xl">
        <div class="flex flex-col gap-6">
          <lk-card class="overflow-hidden p-0">
            <lk-card-content class="grid p-0 md:grid-cols-2">
              <form class="p-6 md:p-8" (submit)="onSubmit($event)">
                <lk-field-group>
                  <div class="flex flex-col items-center gap-2 text-center">
                    <h1 class="text-2xl font-bold">Welcome back</h1>
                    <p class="text-balance text-muted-foreground">
                      Login to your Acme Inc account
                    </p>
                  </div>
                  <lk-field>
                    <label lkFieldLabel for="login04-email">Email</label>
                    <input
                      lkInput
                      id="login04-email"
                      type="email"
                      autocomplete="email"
                      placeholder="m@example.com"
                      required
                    />
                  </lk-field>
                  <lk-field>
                    <div class="flex items-center">
                      <label lkFieldLabel for="login04-password">Password</label>
                      <a
                        href="#forgot-password"
                        (click)="$event.preventDefault()"
                        class="ml-auto text-sm underline-offset-2 hover:underline"
                      >
                        Forgot your password?
                      </a>
                    </div>
                    <input
                      lkInput
                      id="login04-password"
                      type="password"
                      autocomplete="current-password"
                      required
                    />
                  </lk-field>
                  <lk-field>
                    <button lkButton type="submit" class="w-full">Login</button>
                  </lk-field>
                  <lk-field-separator>Or continue with</lk-field-separator>
                  <lk-field class="grid grid-cols-3 gap-4">
                    <button lkButton variant="outline" type="button" aria-label="Login with Apple">
                      Apple
                    </button>
                    <button lkButton variant="outline" type="button" aria-label="Login with Google">
                      Google
                    </button>
                    <button lkButton variant="outline" type="button" aria-label="Login with Meta">
                      Meta
                    </button>
                  </lk-field>
                  <lk-field-description class="text-center">
                    Don't have an account?
                    <a href="#signup" (click)="$event.preventDefault()">Sign up</a>
                  </lk-field-description>
                  @if (submitted()) {
                    <p role="status" class="text-center text-sm text-muted-foreground">
                      Sign-in request submitted.
                    </p>
                  }
                </lk-field-group>
              </form>
              <div class="relative hidden bg-muted md:block">
                <img
                  src="/placeholder.svg"
                  alt="Workspace preview"
                  class="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
                />
              </div>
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
      </div>
    </main>
  `,
})
export class Login04Component {
  protected readonly submitted = signal(false);

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.submitted.set(true);
  }
}
