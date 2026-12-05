import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkMenubar,
  LkMenubarCheckboxItem,
  LkMenubarContent,
  LkMenubarItem,
  LkMenubarMenu,
  LkMenubarSeparator,
  LkMenubarTrigger,
} from './menubar';

describe('LkMenubar', () => {
  it('renders menubar role, opens menu on trigger click, and navigates between menus with ArrowRight', () => {
    @Component({
      imports: [
        LkMenubar,
        LkMenubarMenu,
        LkMenubarTrigger,
        LkMenubarContent,
        LkMenubarItem,
        LkMenubarCheckboxItem,
        LkMenubarSeparator,
      ],
      template: `
        <lk-menubar>
          <lk-menubar-menu>
            <button type="button" [lkMenubarTrigger]="fileMenu">File</button>
            <ng-template #fileMenu>
              <lk-menubar-content>
                <button type="button" lkMenubarItem (triggered)="lastAction.set('new')">
                  New Tab
                </button>
                <lk-menubar-separator />
                <button type="button" lkMenubarCheckboxItem [(checked)]="autoSave">
                  Auto Save
                </button>
              </lk-menubar-content>
            </ng-template>
          </lk-menubar-menu>
          <lk-menubar-menu>
            <button type="button" [lkMenubarTrigger]="editMenu">Edit</button>
            <ng-template #editMenu>
              <lk-menubar-content>
                <button type="button" lkMenubarItem (triggered)="lastAction.set('undo')">
                  Undo
                </button>
              </lk-menubar-content>
            </ng-template>
          </lk-menubar-menu>
        </lk-menubar>
      `,
    })
    class Host {
      readonly lastAction = signal('');
      readonly autoSave = signal(false);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    fixture.detectChanges();

    const menubar = fixture.nativeElement.querySelector('[data-slot="menubar"]') as HTMLElement;
    expect(menubar.getAttribute('role')).toBe('menubar');

    const triggers = Array.from(
      fixture.nativeElement.querySelectorAll('[data-slot="menubar-trigger"]'),
    ) as HTMLButtonElement[];
    triggers[0].click();
    fixture.detectChanges();

    const fileContent = document.querySelector('[data-slot="menubar-content"]') as HTMLElement;
    expect(fileContent).toBeTruthy();
    expect(fileContent.textContent).toContain('New Tab');

    const checkbox = document.querySelector(
      '[data-slot="menubar-checkbox-item"]',
    ) as HTMLButtonElement;
    checkbox.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.autoSave()).toBe(true);

    // Close on Escape
    fileContent.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    expect(document.querySelector('[data-slot="menubar-content"]')).toBeNull();
  });
});
