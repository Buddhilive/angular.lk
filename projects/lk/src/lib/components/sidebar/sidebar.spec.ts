import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LucideSquareTerminal } from '@lucide/angular';
import { MobileService } from '../../services/mobile.service';
import {
  LkCollapsible,
  LkCollapsibleContent,
  LkCollapsibleTrigger,
} from '../collapsible/collapsible';
import { LkIcon } from '../icon/icon';
import {
  LkSidebar,
  LkSidebarContent,
  LkSidebarGroup,
  LkSidebarGroupLabel,
  LkSidebarInset,
  LkSidebarMenu,
  LkSidebarMenuButton,
  LkSidebarMenuItem,
  LkSidebarMenuSub,
  LkSidebarMenuSubButton,
  LkSidebarMenuSubItem,
  LkSidebarProvider,
  LkSidebarRail,
  LkSidebarTrigger,
} from './sidebar';

describe('LkSidebar', () => {
  const isMobileSignal = signal(false);

  beforeEach(() => {
    isMobileSignal.set(false);
    TestBed.configureTestingModule({
      providers: [
        {
          provide: MobileService,
          useValue: { isMobile: isMobileSignal.asReadonly() },
        },
      ],
    });
  });

  it('toggles desktop sidebar via trigger, rail, and Ctrl+B shortcut', () => {
    @Component({
      imports: [
        LkSidebarProvider,
        LkSidebar,
        LkSidebarContent,
        LkSidebarGroup,
        LkSidebarGroupLabel,
        LkSidebarMenu,
        LkSidebarMenuItem,
        LkSidebarMenuButton,
        LkSidebarTrigger,
        LkSidebarRail,
        LkSidebarInset,
      ],
      template: `
        <lk-sidebar-provider persistence="none">
          <lk-sidebar collapsible="icon">
            <lk-sidebar-content>
              <lk-sidebar-group>
                <lk-sidebar-group-label>Navigation</lk-sidebar-group-label>
                <ul lkSidebarMenu>
                  <li lkSidebarMenuItem>
                    <a lkSidebarMenuButton [isActive]="true" tooltip="Dashboard">
                      <span>Dashboard</span>
                    </a>
                  </li>
                </ul>
              </lk-sidebar-group>
            </lk-sidebar-content>
            <button lkSidebarRail></button>
          </lk-sidebar>
          <main lkSidebarInset>
            <lk-sidebar-trigger />
          </main>
        </lk-sidebar-provider>
      `,
    })
    class Host {}

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();

    const sidebar = fixture.nativeElement.querySelector('[data-slot="sidebar"]') as HTMLElement;
    expect(sidebar.getAttribute('data-state')).toBe('expanded');

    const trigger = fixture.nativeElement.querySelector(
      '[data-slot="sidebar-trigger"]',
    ) as HTMLButtonElement;
    trigger.click();
    fixture.detectChanges();
    expect(sidebar.getAttribute('data-state')).toBe('collapsed');

    const rail = fixture.nativeElement.querySelector(
      '[data-slot="sidebar-rail"]',
    ) as HTMLButtonElement;
    rail.click();
    fixture.detectChanges();
    expect(sidebar.getAttribute('data-state')).toBe('expanded');

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'b', ctrlKey: true }));
    fixture.detectChanges();
    expect(sidebar.getAttribute('data-state')).toBe('collapsed');
  });

  it('preserves menu button icons and shows tooltip when collapsed alongside collapsible items', async () => {
    @Component({
      imports: [
        LkSidebarProvider,
        LkSidebar,
        LkSidebarContent,
        LkSidebarGroup,
        LkSidebarGroupLabel,
        LkSidebarMenu,
        LkSidebarMenuItem,
        LkSidebarMenuButton,
        LkSidebarMenuSub,
        LkSidebarMenuSubItem,
        LkSidebarMenuSubButton,
        LkSidebarTrigger,
        LkCollapsible,
        LkCollapsibleTrigger,
        LkCollapsibleContent,
        LkIcon,
      ],
      template: `
        <lk-sidebar-provider persistence="none">
          <lk-sidebar collapsible="icon">
            <lk-sidebar-content>
              <lk-sidebar-group>
                <lk-sidebar-group-label>Platform</lk-sidebar-group-label>
                <ul lkSidebarMenu>
                  <li lkSidebarMenuItem lkCollapsible [open]="true" class="group/collapsible">
                    <button lkSidebarMenuButton lkCollapsibleTrigger type="button" tooltip="Playground">
                      <lk-icon [icon]="TerminalIcon" class="size-4" />
                      <span>Playground</span>
                    </button>
                    <lk-collapsible-content>
                      <ul lkSidebarMenuSub>
                        <li lkSidebarMenuSubItem>
                          <a lkSidebarMenuSubButton href="#history"><span>History</span></a>
                        </li>
                      </ul>
                    </lk-collapsible-content>
                  </li>
                </ul>
              </lk-sidebar-group>
            </lk-sidebar-content>
          </lk-sidebar>
          <lk-sidebar-trigger />
        </lk-sidebar-provider>
      `,
    })
    class Host {
      readonly TerminalIcon = LucideSquareTerminal;
    }

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector(
      '[data-slot="sidebar-trigger"]',
    ) as HTMLButtonElement;
    const menuButton = fixture.nativeElement.querySelector(
      '[data-sidebar="menu-button"]',
    ) as HTMLButtonElement;
    const collapsible = fixture.nativeElement.querySelector(
      '[data-slot="collapsible"]',
    ) as HTMLElement;

    expect(collapsible.getAttribute('data-state')).toBe('open');
    menuButton.click();
    fixture.detectChanges();
    expect(collapsible.getAttribute('data-state')).toBe('closed');

    trigger.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const icon = menuButton.querySelector('lk-icon');
    expect(icon).toBeTruthy();
    expect(icon?.querySelector('svg')).toBeTruthy();

    menuButton.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
    await fixture.whenStable();
    const sidebarEl = fixture.nativeElement.querySelector('[data-slot="sidebar"]') as HTMLElement;
    expect(sidebarEl.getAttribute('data-state')).toBe('collapsed');
    const tooltip = document.querySelector('[role="tooltip"]') as HTMLElement;
    expect(tooltip).toBeTruthy();
    expect(tooltip.textContent).toContain('Playground');
    expect(menuButton.getAttribute('aria-describedby')).toBe(tooltip.id);
  });

  it('renders mobile LkSheet drawer when on mobile viewport', () => {
    isMobileSignal.set(true);

    @Component({
      imports: [LkSidebarProvider, LkSidebar, LkSidebarContent, LkSidebarTrigger],
      template: `
        <lk-sidebar-provider persistence="none">
          <lk-sidebar>
            <lk-sidebar-content>Mobile Nav</lk-sidebar-content>
          </lk-sidebar>
          <lk-sidebar-trigger />
        </lk-sidebar-provider>
      `,
    })
    class Host {}

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector(
      '[data-slot="sidebar-trigger"]',
    ) as HTMLButtonElement;
    trigger.click();
    fixture.detectChanges();

    const mobileSidebar = fixture.nativeElement.querySelector(
      '[data-mobile="true"]',
    ) as HTMLElement;
    expect(mobileSidebar).toBeTruthy();
    expect(mobileSidebar.textContent).toContain('Mobile Nav');
  });
});
