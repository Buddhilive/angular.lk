import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkContextMenuCheckboxItem,
  LkContextMenuContent,
  LkContextMenuItem,
  LkContextMenuSeparator,
  LkContextMenuTrigger,
} from './context-menu';

describe('LkContextMenu', () => {
  it('opens on contextmenu event and handles item actions and Escape dismissal', () => {
    @Component({
      imports: [
        LkContextMenuTrigger,
        LkContextMenuContent,
        LkContextMenuItem,
        LkContextMenuCheckboxItem,
        LkContextMenuSeparator,
      ],
      template: `
        <div [lkContextMenuTrigger]="ctxMenu" class="h-32 w-64">Right click here</div>
        <ng-template #ctxMenu>
          <lk-context-menu-content>
            <button type="button" lkContextMenuItem (triggered)="action.set('back')">Back</button>
            <lk-context-menu-separator />
            <button type="button" lkContextMenuCheckboxItem [(checked)]="showBookmarks">
              Show Bookmarks
            </button>
          </lk-context-menu-content>
        </ng-template>
      `,
    })
    class Host {
      readonly action = signal('');
      readonly showBookmarks = signal(false);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector(
      '[data-slot="context-menu-trigger"]',
    ) as HTMLElement;
    trigger.dispatchEvent(
      new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 50, clientY: 50 }),
    );
    fixture.detectChanges();

    const content = document.querySelector('[data-slot="context-menu-content"]') as HTMLElement;
    expect(content).toBeTruthy();

    const checkbox = document.querySelector(
      '[data-slot="context-menu-checkbox-item"]',
    ) as HTMLButtonElement;
    checkbox.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.showBookmarks()).toBe(true);

    content.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    expect(document.querySelector('[data-slot="context-menu-content"]')).toBeNull();
  });
});
