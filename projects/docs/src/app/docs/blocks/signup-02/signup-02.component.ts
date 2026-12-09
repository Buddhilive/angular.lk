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
  selector: 'app-signup-02',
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
                  <h1 class="text-2xl font-bold">Create your account</h1>
                  <p class="text-sm text-balance text-muted-foreground">
                    Fill in the form below to create your account
                  </p>
                </div>
                <lk-field>
                  <label lkFieldLabel for="signup02-name">Full Name</label>
                  <input
                    lkInput
                    id="signup02-name"
                    type="text"
                    autocomplete="name"
                    placeholder="John Doe"
                    required
                  />
                </lk-field>
                <lk-field>
                  <label lkFieldLabel for="signup02-email">Email</label>
                  <input
                    lkInput
                    id="signup02-email"
                    type="email"
                    autocomplete="email"
                    placeholder="m@example.com"
                    required
                  />
                  <p lkFieldDescription>
                    We'll use this to contact you. We will not share your email with anyone else.
                  </p>
                </lk-field>
                <lk-field>
                  <label lkFieldLabel for="signup02-password">Password</label>
                  <input
                    lkInput
                    id="signup02-password"
                    type="password"
                    autocomplete="new-password"
                    minlength="8"
                    required
                  />
                  <p lkFieldDescription>Must be at least 8 characters long.</p>
                </lk-field>
                <lk-field>
                  <label lkFieldLabel for="signup02-confirm">Confirm Password</label>
                  <input
                    lkInput
                    id="signup02-confirm"
                    type="password"
                    autocomplete="new-password"
                    minlength="8"
                    required
                  />
                  <p lkFieldDescription>Please confirm your password.</p>
                </lk-field>
                <lk-field>
                  <button lkButton type="submit" class="w-full">Create Account</button>
                </lk-field>
                <lk-field-separator>Or continue with</lk-field-separator>
                <lk-field>
                  <button lkButton variant="outline" type="button" class="w-full">
                    Sign up with GitHub
                  </button>
                  <lk-field-description class="px-6 text-center">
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
export class Signup02Component {
  protected readonly BrandIcon = LucideGalleryVerticalEnd;
  protected readonly submitted = signal(false);

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.submitted.set(true);
  }
}
