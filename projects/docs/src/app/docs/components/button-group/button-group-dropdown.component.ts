import { Component } from '@angular/core';
import {
  AlertTriangle,
  Check,
  ChevronDown,
  Copy,
  Share,
  Trash,
  UserRoundX,
  VolumeOff,
} from 'lucide-angular';
import {
  LkButton,
  LkButtonGroup,
  LkDropdownMenuContent,
  LkDropdownMenuGroup,
  LkDropdownMenuItem,
  LkDropdownMenuSeparator,
  LkDropdownMenuTrigger,
  LkIcon,
} from 'lk';

@Component({
  selector: 'app-button-group-dropdown',
  imports: [
    LkButton,
    LkButtonGroup,
    LkDropdownMenuContent,
    LkDropdownMenuGroup,
    LkDropdownMenuItem,
    LkDropdownMenuSeparator,
    LkDropdownMenuTrigger,
    LkIcon,
  ],
  template: `
    <lk-button-group>
      <button lkButton type="button" variant="outline">Follow</button>
      <button
        lkButton
        type="button"
        variant="outline"
        class="!pl-2"
        [lkDropdownMenuTrigger]="menu"
        aria-label="More options"
      >
        <lk-icon [icon]="chevronDownIcon" size="sm" />
      </button>
      <ng-template #menu>
        <lk-dropdown-menu-content align="end" class="[--radius:1rem]">
          <lk-dropdown-menu-group>
            <button type="button" lkDropdownMenuItem>
              <lk-icon [icon]="volumeOffIcon" size="sm" />
              Mute Conversation
            </button>
            <button type="button" lkDropdownMenuItem>
              <lk-icon [icon]="checkIcon" size="sm" />
              Mark as Read
            </button>
            <button type="button" lkDropdownMenuItem>
              <lk-icon [icon]="alertTriangleIcon" size="sm" />
              Report Conversation
            </button>
            <button type="button" lkDropdownMenuItem>
              <lk-icon [icon]="userRoundXIcon" size="sm" />
              Block User
            </button>
            <button type="button" lkDropdownMenuItem>
              <lk-icon [icon]="shareIcon" size="sm" />
              Share Conversation
            </button>
            <button type="button" lkDropdownMenuItem>
              <lk-icon [icon]="copyIcon" size="sm" />
              Copy Conversation
            </button>
          </lk-dropdown-menu-group>
          <lk-dropdown-menu-separator />
          <lk-dropdown-menu-group>
            <button type="button" lkDropdownMenuItem variant="destructive">
              <lk-icon [icon]="trashIcon" size="sm" />
              Delete Conversation
            </button>
          </lk-dropdown-menu-group>
        </lk-dropdown-menu-content>
      </ng-template>
    </lk-button-group>
  `,
})
export class ButtonGroupDropdownComponent {
  protected readonly chevronDownIcon = ChevronDown;
  protected readonly volumeOffIcon = VolumeOff;
  protected readonly checkIcon = Check;
  protected readonly alertTriangleIcon = AlertTriangle;
  protected readonly userRoundXIcon = UserRoundX;
  protected readonly shareIcon = Share;
  protected readonly copyIcon = Copy;
  protected readonly trashIcon = Trash;
}
