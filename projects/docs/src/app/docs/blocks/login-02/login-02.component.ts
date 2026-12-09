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
  selector: 'app-login-02',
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
    <main class="grid min-h-svh lg:grid-cols-2">
      <div class="flex flex-col gap-4 p-6 md:p-10">
        <div class="flex justify-center gap-2 md:justify-start">
          <a href="#home" (click)="$event.preventDefault()" class="flex items-center gap-2 font-medium">
            <div class="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <lk-icon [icon]="BrandIcon" class="size-4" />
            </div>
            Acme Inc.
          </a>
        </div>
        <div class="flex flex-1 items-center justify-center">
          <div class="w-full max-w-xs">
            <form class="flex flex-col gap-6" (submit)="onSubmit($event)">
              <lk-field-group>
                <div class="flex flex-col items-center gap-1 text-center">
                  <h1 class="text-2xl font-bold">Login to your account</h1>
                  <p class="text-sm text-balance text-muted-foreground">
                    Enter your email below to login to your account
                  </p>
                </div>
                <lk-field>
                  <label lkFieldLabel for="login02-email">Email</label>
                  <input
                    lkInput
                    id="login02-email"
                    type="email"
                    autocomplete="email"
                    placeholder="m@example.com"
                    required
                  />
                </lk-field>
                <lk-field>
                  <div class="flex items-center">
                    <label lkFieldLabel for="login02-password">Password</label>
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
                    id="login02-password"
                    type="password"
                    autocomplete="current-password"
                    required
                  />
                </lk-field>
                <lk-field>
                  <button lkButton type="submit" class="w-full">Login</button>
                </lk-field>
                <lk-field-separator>Or continue with</lk-field-separator>
                <lk-field>
                  <button lkButton variant="outline" type="button" class="w-full">
                    Login with GitHub
                  </button>
                  <lk-field-description class="text-center">
                    Don't have an account?
                    <a href="#signup" (click)="$event.preventDefault()" class="underline underline-offset-4">
                      Sign up
                    </a>
                  </lk-field-description>
                </lk-field>
                @if (submitted()) {
                  <p role="status" class="text-center text-sm text-muted-foreground">
                    Sign-in request submitted.
                  </p>
                }
              </lk-field-group>
            </form>
          </div>
        </div>
      </div>
      <div class="relative hidden bg-muted lg:block">
        <img
          src="/placeholder.svg"
          alt="Abstract workspace illustration"
          class="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </div>
    </main>
  `,
})
export class Login02Component {
  protected readonly BrandIcon = LucideGalleryVerticalEnd;
  protected readonly submitted = signal(false);

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.submitted.set(true);
  }
}
