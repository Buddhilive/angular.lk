import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkDropdownMenuCheckboxItem,
  LkDropdownMenuContent,
  LkDropdownMenuItem,
  LkDropdownMenuLabel,
  LkDropdownMenuRadioGroup,
  LkDropdownMenuRadioItem,
  LkDropdownMenuSeparator,
  LkDropdownMenuShortcut,
  LkDropdownMenuTrigger,
} from './dropdown-menu';

describe('LkDropdownMenu', () => {
  it('opens on trigger click, toggles checkbox/radio items, and closes on Escape', async () => {
    @Component({
      imports: [
        LkDropdownMenuTrigger,
        LkDropdownMenuContent,
        LkDropdownMenuLabel,
        LkDropdownMenuSeparator,
        LkDropdownMenuItem,
        LkDropdownMenuCheckboxItem,
        LkDropdownMenuRadioGroup,
        LkDropdownMenuRadioItem,
        LkDropdownMenuShortcut,
      ],
      template: `
        <button type="button" [lkDropdownMenuTrigger]="menu">Open Menu</button>
        <ng-template #menu>
          <lk-dropdown-menu-content>
            <lk-dropdown-menu-label>Options</lk-dropdown-menu-label>
            <lk-dropdown-menu-separator />
            <button type="button" lkDropdownMenuItem (triggered)="clicked.set(true)">
              Profile <span lkDropdownMenuShortcut>⌘P</span>
            </button>
            <button type="button" lkDropdownMenuCheckboxItem [(checked)]="showBar">
              Status Bar
            </button>
            <lk-dropdown-menu-radio-group [(value)]="position">
              <button type="button" lkDropdownMenuRadioItem value="top">Top</button>
              <button type="button" lkDropdownMenuRadioItem value="bottom">Bottom</button>
            </lk-dropdown-menu-radio-group>
          </lk-dropdown-menu-content>
        </ng-template>
      `,
    })
    class Host {
      readonly clicked = signal(false);
      readonly showBar = signal(false);
      readonly position = signal<string | undefined>('top');
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector(
      '[data-slot="dropdown-menu-trigger"]',
    ) as HTMLButtonElement;
    trigger.click();
    fixture.detectChanges();

    const content = document.querySelector('[data-slot="dropdown-menu-content"]') as HTMLElement;
    expect(content).toBeTruthy();

    content.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', keyCode: 27, bubbles: true }),
    );
    fixture.detectChanges();
    await fixture.whenStable();
    expect(document.querySelector('[data-slot="dropdown-menu-content"]')).toBeNull();

    trigger.click();
    fixture.detectChanges();

    const checkbox = document.querySelector(
      '[data-slot="dropdown-menu-checkbox-item"]',
    ) as HTMLButtonElement;
    checkbox.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.showBar()).toBe(true);

    // Re-open menu (CDK Menu closes on item activation) and select radio item
    trigger.click();
    fixture.detectChanges();

    const radioBottom = document.querySelectorAll(
      '[data-slot="dropdown-menu-radio-item"]',
    )[1] as HTMLButtonElement;
    radioBottom.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.position()).toBe('bottom');
  });
});
