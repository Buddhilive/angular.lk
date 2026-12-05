import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkNavigationMenu,
  LkNavigationMenuContent,
  LkNavigationMenuItem,
  LkNavigationMenuLink,
  LkNavigationMenuList,
  LkNavigationMenuTrigger,
} from './navigation-menu';

describe('LkNavigationMenu', () => {
  it('opens content in shared viewport on trigger click and closes on Escape', () => {
    @Component({
      imports: [
        LkNavigationMenu,
        LkNavigationMenuList,
        LkNavigationMenuItem,
        LkNavigationMenuTrigger,
        LkNavigationMenuContent,
        LkNavigationMenuLink,
      ],
      template: `
        <lk-navigation-menu [viewport]="useViewport()">
          <ul lkNavigationMenuList>
            <li lkNavigationMenuItem value="getting-started">
              <button lkNavigationMenuTrigger>Getting Started</button>
              <ng-template>
                <div lkNavigationMenuContent class="w-[300px]">
                  <a lkNavigationMenuLink href="/docs" [active]="true">Introduction</a>
                </div>
              </ng-template>
            </li>
            <li lkNavigationMenuItem>
              <a lkNavigationMenuLink href="/components">Components</a>
            </li>
          </ul>
        </lk-navigation-menu>
      `,
    })
    class Host {
      readonly useViewport = signal(true);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector(
      '[data-slot="navigation-menu-trigger"]',
    ) as HTMLButtonElement;
    expect(trigger.getAttribute('aria-expanded')).toBe('false');

    trigger.click();
    fixture.detectChanges();

    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    const viewport = fixture.nativeElement.querySelector(
      '[data-slot="navigation-menu-viewport"]',
    ) as HTMLElement;
    expect(viewport).toBeTruthy();
    expect(viewport.textContent).toContain('Introduction');

    const nav = fixture.nativeElement.querySelector('[data-slot="navigation-menu"]') as HTMLElement;
    nav.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();

    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(
      fixture.nativeElement.querySelector('[data-slot="navigation-menu-viewport"]'),
    ).toBeNull();
  });

  it('renders inline CDK overlay when viewport=false', () => {
    @Component({
      imports: [
        LkNavigationMenu,
        LkNavigationMenuList,
        LkNavigationMenuItem,
        LkNavigationMenuTrigger,
        LkNavigationMenuContent,
      ],
      template: `
        <lk-navigation-menu [viewport]="false">
          <ul lkNavigationMenuList>
            <li lkNavigationMenuItem value="docs">
              <button lkNavigationMenuTrigger>Docs</button>
              <ng-template>
                <div lkNavigationMenuContent>Inline Overlay Content</div>
              </ng-template>
            </li>
          </ul>
        </lk-navigation-menu>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector(
      '[data-slot="navigation-menu-trigger"]',
    ) as HTMLButtonElement;
    trigger.click();
    fixture.detectChanges();

    const overlayContent = document.querySelector(
      '[data-slot="navigation-menu-content"]',
    ) as HTMLElement;
    expect(overlayContent).toBeTruthy();
    expect(overlayContent.textContent).toContain('Inline Overlay Content');
  });
});
