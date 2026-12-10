import { Component, signal } from '@angular/core';
import {
  LucideCheck,
  LucideCopy,
  LucideInfo,
  LucideStar,
} from '@lucide/angular';
import {
  LkIcon,
  LkInputGroup,
  LkInputGroupAddon,
  LkInputGroupButton,
  LkInputGroupInput,
  LkPopover,
  LkPopoverContent,
  LkPopoverTrigger,
} from 'lk';

@Component({
  selector: 'app-input-group-button',
  imports: [
    LkIcon,
    LkInputGroup,
    LkInputGroupAddon,
    LkInputGroupButton,
    LkInputGroupInput,
    LkPopover,
    LkPopoverContent,
    LkPopoverTrigger,
  ],
  template: `
    <div class="grid w-full max-w-sm gap-6">
      <lk-input-group>
        <input lkInputGroupInput value="https://angular.lk" readonly aria-label="Share URL" />
        <lk-input-group-addon align="inline-end">
          <button
            lkInputGroupButton
            type="button"
            aria-label="Copy"
            title="Copy"
            size="icon-xs"
            (click)="copyUrl()"
          >
            <lk-icon [icon]="isCopied() ? checkIcon : copyIcon" size="sm" />
          </button>
        </lk-input-group-addon>
      </lk-input-group>

      <lk-input-group class="[--radius:9999px]">
        <lk-input-group-addon align="inline-start">
          <lk-popover [(open)]="infoOpen">
            <button
              lkInputGroupButton
              type="button"
              variant="secondary"
              size="icon-xs"
              aria-label="Connection security info"
              lkPopoverTrigger
            >
              <lk-icon [icon]="infoIcon" size="sm" />
            </button>
            <lk-popover-content class="flex flex-col gap-1 rounded-xl text-sm">
              <p class="font-medium">Your connection is not secure.</p>
              <p>You should not enter any sensitive information on this site.</p>
            </lk-popover-content>
          </lk-popover>
        </lk-input-group-addon>
        <lk-input-group-addon class="pl-1.5 text-muted-foreground">https://</lk-input-group-addon>
        <input lkInputGroupInput id="input-secure-19" type="text" aria-label="Website address" />
        <lk-input-group-addon align="inline-end">
          <button
            lkInputGroupButton
            type="button"
            size="icon-xs"
            aria-label="Toggle favorite"
            (click)="toggleFavorite()"
          >
            <lk-icon
              [icon]="starIcon"
              size="sm"
              [class]="isFavorite() ? 'fill-blue-600 stroke-blue-600' : ''"
            />
          </button>
        </lk-input-group-addon>
      </lk-input-group>

      <lk-input-group>
        <input lkInputGroupInput type="search" placeholder="Type to search..." aria-label="Search" />
        <lk-input-group-addon align="inline-end">
          <button lkInputGroupButton type="button" variant="secondary">Search</button>
        </lk-input-group-addon>
      </lk-input-group>
    </div>
  `,
})
export class InputGroupButtonComponent {
  protected readonly checkIcon = LucideCheck;
  protected readonly copyIcon = LucideCopy;
  protected readonly infoIcon = LucideInfo;
  protected readonly starIcon = LucideStar;
  readonly isCopied = signal(false);
  readonly isFavorite = signal(false);
  readonly infoOpen = signal(false);

  copyUrl(): void {
    navigator.clipboard?.writeText('https://angular.lk');
    this.isCopied.set(true);
    setTimeout(() => this.isCopied.set(false), 1500);
  }

  toggleFavorite(): void {
    this.isFavorite.update((v) => !v);
  }
}
