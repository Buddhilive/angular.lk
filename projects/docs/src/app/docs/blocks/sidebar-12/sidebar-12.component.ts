import { Component, signal } from '@angular/core';
import {
  LucideCheck,
  LucideChevronRight,
  LucideChevronsUpDown,
  LucidePlus,
} from '@lucide/angular';
import {
  LkAvatar,
  LkAvatarFallback,
  LkAvatarImage,
  LkBreadcrumb,
  LkBreadcrumbItem,
  LkBreadcrumbList,
  LkBreadcrumbPage,
  LkCalendar,
  LkCollapsible,
  LkCollapsibleContent,
  LkCollapsibleTrigger,
  LkDropdownMenuContent,
  LkDropdownMenuItem,
  LkDropdownMenuTrigger,
  LkIcon,
  LkSeparator,
  LkSidebar,
  LkSidebarContent,
  LkSidebarFooter,
  LkSidebarGroup,
  LkSidebarGroupContent,
  LkSidebarGroupLabel,
  LkSidebarHeader,
  LkSidebarInset,
  LkSidebarMenu,
  LkSidebarMenuButton,
  LkSidebarMenuItem,
  LkSidebarProvider,
  LkSidebarRail,
  LkSidebarSeparator,
  LkSidebarTrigger,
} from 'lk';
import { SIDEBAR_USER } from '../shared/sidebar-data';

@Component({
  selector: 'app-sidebar-12',
  imports: [
    LkAvatar,
    LkAvatarFallback,
    LkAvatarImage,
    LkBreadcrumb,
    LkBreadcrumbItem,
    LkBreadcrumbList,
    LkBreadcrumbPage,
    LkCalendar,
    LkCollapsible,
    LkCollapsibleContent,
    LkCollapsibleTrigger,
    LkDropdownMenuContent,
    LkDropdownMenuItem,
    LkDropdownMenuTrigger,
    LkIcon,
    LkSeparator,
    LkSidebar,
    LkSidebarContent,
    LkSidebarFooter,
    LkSidebarGroup,
    LkSidebarGroupContent,
    LkSidebarGroupLabel,
    LkSidebarHeader,
    LkSidebarInset,
    LkSidebarMenu,
    LkSidebarMenuButton,
    LkSidebarMenuItem,
    LkSidebarProvider,
    LkSidebarRail,
    LkSidebarSeparator,
    LkSidebarTrigger,
  ],
  template: `
    <lk-sidebar-provider>
      <lk-sidebar>
        <lk-sidebar-header class="h-16 border-b border-sidebar-border">
          <ul lkSidebarMenu>
            <li lkSidebarMenuItem>
              <button lkSidebarMenuButton size="lg" type="button" [lkDropdownMenuTrigger]="userMenu">
                <lk-avatar class="size-8 rounded-lg">
                  <img lkAvatarImage [src]="user.avatar" [alt]="user.name" />
                  <lk-avatar-fallback class="rounded-lg">CN</lk-avatar-fallback>
                </lk-avatar>
                <div class="grid flex-1 text-left text-sm leading-tight">
                  <span class="truncate font-medium">{{ user.name }}</span>
                  <span class="truncate text-xs text-muted-foreground">{{ user.email }}</span>
                </div>
                <lk-icon [icon]="ChevronsIcon" class="ml-auto size-4" />
              </button>
              <ng-template #userMenu>
                <lk-dropdown-menu-content class="min-w-56 rounded-lg">
                  <button type="button" lkDropdownMenuItem>Account</button>
                  <button type="button" lkDropdownMenuItem>Billing</button>
                  <button type="button" lkDropdownMenuItem>Log out</button>
                </lk-dropdown-menu-content>
              </ng-template>
            </li>
          </ul>
        </lk-sidebar-header>
        <lk-sidebar-content>
          <lk-sidebar-group class="px-0">
            <lk-sidebar-group-content class="flex justify-center">
              <lk-calendar [(value)]="selectedDate" class="border-0 p-2" />
            </lk-sidebar-group-content>
          </lk-sidebar-group>
          <lk-sidebar-separator class="mx-0" />
          @for (group of calendarGroups; track group.name) {
            <lk-collapsible [open]="true" class="group/collapsible">
              <lk-sidebar-group class="py-0">
                <lk-sidebar-group-label class="group/label w-full text-sm text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
                  <button lkCollapsibleTrigger type="button" class="flex w-full items-center">
                    {{ group.name }}
                    <lk-icon [icon]="ChevronRightIcon" class="ml-auto size-4 transition-transform group-data-[state=open]/collapsible:rotate-90" />
                  </button>
                </lk-sidebar-group-label>
                <lk-collapsible-content>
                  <lk-sidebar-group-content>
                    <ul lkSidebarMenu>
                      @for (item of group.items; track item) {
                        <li lkSidebarMenuItem>
                          <button lkSidebarMenuButton type="button" (click)="toggleCalendar(item)">
                            <span
                              class="flex aspect-square size-4 shrink-0 items-center justify-center rounded-xs border border-sidebar-border"
                              [class]="isSelected(item) ? 'border-sidebar-primary bg-sidebar-primary text-sidebar-primary-foreground' : ''"
                            >
                              @if (isSelected(item)) {
                                <lk-icon [icon]="CheckIcon" class="size-3" />
                              }
                            </span>
                            <span>{{ item }}</span>
                          </button>
                        </li>
                      }
                    </ul>
                  </lk-sidebar-group-content>
                </lk-collapsible-content>
              </lk-sidebar-group>
            </lk-collapsible>
          }
        </lk-sidebar-content>
        <lk-sidebar-footer>
          <ul lkSidebarMenu>
            <li lkSidebarMenuItem>
              <button lkSidebarMenuButton type="button">
                <lk-icon [icon]="PlusIcon" class="size-4" />
                <span>New Calendar</span>
              </button>
            </li>
          </ul>
        </lk-sidebar-footer>
        <button lkSidebarRail aria-label="Toggle sidebar"></button>
      </lk-sidebar>
      <main lkSidebarInset>
        <header class="sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b bg-background px-4">
          <lk-sidebar-trigger class="-ml-1" />
          <lk-separator orientation="vertical" class="mr-2 h-4" />
          <lk-breadcrumb>
            <ol lkBreadcrumbList>
              <li lkBreadcrumbItem><span lkBreadcrumbPage>October 2026</span></li>
            </ol>
          </lk-breadcrumb>
        </header>
        <div class="flex flex-1 flex-col gap-4 p-4">
          <div class="grid auto-rows-min gap-4 md:grid-cols-5">
            @for (cell of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; track cell) {
              <div class="aspect-square rounded-xl bg-muted/50"></div>
            }
          </div>
        </div>
      </main>
    </lk-sidebar-provider>
  `,
})
export class Sidebar12Component {
  protected readonly ChevronsIcon = LucideChevronsUpDown;
  protected readonly ChevronRightIcon = LucideChevronRight;
  protected readonly CheckIcon = LucideCheck;
  protected readonly PlusIcon = LucidePlus;

  protected readonly user = SIDEBAR_USER;
  protected readonly selectedDate = signal<Date | null>(new Date());
  protected readonly activeCalendars = signal<string[]>(['Personal', 'Work', 'Holidays']);

  protected readonly calendarGroups = [
    { name: 'My Calendars', items: ['Personal', 'Work', 'Family'] },
    { name: 'Favorites', items: ['Holidays', 'Birthdays'] },
    { name: 'Other', items: ['Travel', 'Reminders', 'Deadlines'] },
  ];

  protected isSelected(name: string): boolean {
    return this.activeCalendars().includes(name);
  }

  protected toggleCalendar(name: string): void {
    this.activeCalendars.update((list) =>
      list.includes(name) ? list.filter((i) => i !== name) : [...list, name],
    );
  }
}
