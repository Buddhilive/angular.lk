import { Component } from '@angular/core';
import {
  LucideCopy,
  LucideCornerDownLeft,
  LucideFileCode,
  LucideRefreshCw,
} from '@lucide/angular';
import {
  LkIcon,
  LkInputGroup,
  LkInputGroupAddon,
  LkInputGroupButton,
  LkInputGroupText,
  LkInputGroupTextarea,
} from 'lk';

@Component({
  selector: 'app-input-group-textarea',
  imports: [
    LkIcon,
    LkInputGroup,
    LkInputGroupAddon,
    LkInputGroupButton,
    LkInputGroupText,
    LkInputGroupTextarea,
  ],
  template: `
    <div class="grid w-full max-w-md gap-4">
      <lk-input-group>
        <textarea
          lkInputGroupTextarea
          id="textarea-code-32"
          placeholder="console.log('Hello, world!');"
          class="min-h-[200px]"
          aria-label="JavaScript code editor"
        ></textarea>
        <lk-input-group-addon align="block-end" class="border-t">
          <span lkInputGroupText>Line 1, Column 1</span>
          <button lkInputGroupButton type="button" size="sm" class="ml-auto" variant="default">
            Run <lk-icon [icon]="enterIcon" size="sm" />
          </button>
        </lk-input-group-addon>
        <lk-input-group-addon align="block-start" class="border-b">
          <span lkInputGroupText class="font-mono font-medium">
            <lk-icon [icon]="codeIcon" size="sm" />
            script.js
          </span>
          <button
            lkInputGroupButton
            type="button"
            class="ml-auto"
            size="icon-xs"
            aria-label="Refresh script"
          >
            <lk-icon [icon]="refreshIcon" size="sm" />
          </button>
          <button
            lkInputGroupButton
            type="button"
            variant="ghost"
            size="icon-xs"
            aria-label="Copy script"
          >
            <lk-icon [icon]="copyIcon" size="sm" />
          </button>
        </lk-input-group-addon>
      </lk-input-group>
    </div>
  `,
})
export class InputGroupTextareaComponent {
  protected readonly enterIcon = LucideCornerDownLeft;
  protected readonly codeIcon = LucideFileCode;
  protected readonly refreshIcon = LucideRefreshCw;
  protected readonly copyIcon = LucideCopy;
}
