import { isPlatformBrowser, NgTemplateOutlet } from '@angular/common';
import { Component, DestroyRef, inject, PLATFORM_ID, signal } from '@angular/core';
import {
  LkButton,
  LkDialog,
  LkDialogContent,
  LkDialogDescription,
  LkDialogHeader,
  LkDialogTitle,
  LkDialogTrigger,
  LkDrawer,
  LkDrawerClose,
  LkDrawerContent,
  LkDrawerDescription,
  LkDrawerFooter,
  LkDrawerHeader,
  LkDrawerTitle,
  LkDrawerTrigger,
  LkInput,
  LkLabel,
} from 'lk';

@Component({
  selector: 'app-drawer-dialog',
  imports: [
    NgTemplateOutlet,
    LkButton,
    LkDialog,
    LkDialogTrigger,
    LkDialogContent,
    LkDialogHeader,
    LkDialogTitle,
    LkDialogDescription,
    LkDrawer,
    LkDrawerTrigger,
    LkDrawerContent,
    LkDrawerHeader,
    LkDrawerTitle,
    LkDrawerDescription,
    LkDrawerFooter,
    LkDrawerClose,
    LkInput,
    LkLabel,
  ],
  template: `
    <div class="rounded-lg border border-border bg-card p-6">
      @if (isDesktop()) {
        <lk-dialog [(open)]="open">
          <button lkButton variant="outline" type="button" lkDialogTrigger>Edit Profile</button>
          <lk-dialog-content class="sm:max-w-[425px]">
            <lk-dialog-header>
              <lk-dialog-title>Edit profile</lk-dialog-title>
              <lk-dialog-description>
                Make changes to your profile here. Click save when you're done.
              </lk-dialog-description>
            </lk-dialog-header>
            <ng-container
              *ngTemplateOutlet="profileForm; context: { formClass: '' }"
            />
          </lk-dialog-content>
        </lk-dialog>
      } @else {
        <lk-drawer [(open)]="open" direction="bottom">
          <button lkButton variant="outline" type="button" lkDrawerTrigger>Edit Profile</button>
          <lk-drawer-content>
            <lk-drawer-header class="text-left">
              <lk-drawer-title>Edit profile</lk-drawer-title>
              <lk-drawer-description>
                Make changes to your profile here. Click save when you're done.
              </lk-drawer-description>
            </lk-drawer-header>
            <ng-container
              *ngTemplateOutlet="profileForm; context: { formClass: 'px-4' }"
            />
            <lk-drawer-footer class="pt-2">
              <button lkButton variant="outline" type="button" lkDrawerClose>Cancel</button>
            </lk-drawer-footer>
          </lk-drawer-content>
        </lk-drawer>
      }
    </div>

    <ng-template #profileForm let-formClass="formClass">
      <form
        class="grid items-start gap-6 {{ formClass }}"
        (submit)="onSubmit($event)"
      >
        <div class="grid gap-3">
          <label lkLabel for="drawer-dialog-email">Email</label>
          <input
            lkInput
            type="email"
            id="drawer-dialog-email"
            value="shadcn@example.com"
          />
        </div>
        <div class="grid gap-3">
          <label lkLabel for="drawer-dialog-username">Username</label>
          <input lkInput id="drawer-dialog-username" value="@shadcn" />
        </div>
        <button lkButton type="submit">Save changes</button>
      </form>
    </ng-template>
  `,
})
export class DrawerDialogComponent {
  readonly open = signal(false);
  readonly isDesktop = signal(true);

  constructor() {
    const platformId = inject(PLATFORM_ID);
    const destroyRef = inject(DestroyRef);

    if (isPlatformBrowser(platformId)) {
      const mediaQuery = window.matchMedia('(min-width: 768px)');
      this.isDesktop.set(mediaQuery.matches);

      const onChange = (event: MediaQueryListEvent) => this.isDesktop.set(event.matches);
      mediaQuery.addEventListener('change', onChange);
      destroyRef.onDestroy(() => mediaQuery.removeEventListener('change', onChange));
    }
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    this.open.set(false);
  }
}
