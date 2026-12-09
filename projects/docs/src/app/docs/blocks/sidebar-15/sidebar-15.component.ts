import { Component, signal } from '@angular/core';
import {
  LucideCalendar,
  LucideHouse,
  LucideInbox,
  LucidePlus,
  LucideSearch,
  LucideSparkles,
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
  LkSidebarTrigger,
} from 'lk';
import { SIDEBAR_USER } from '../shared/sidebar-data';

@Component({
  selector: 'app-sidebar-15',
  imports: [
    LkAvatar,
    LkAvatarFallback,
    LkAvatarImage,
    LkBreadcrumb,
    LkBreadcrumbItem,
    LkBreadcrumbList,
    LkBreadcrumbPage,
    LkCalendar,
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
    LkSidebarTrigger,
  ],
  template: `
    <lk-sidebar-provider>
      <lk-sidebar class="border-r-0">
        <lk-sidebar-header>
          <ul lkSidebarMenu>
            <li lkSidebarMenuItem>
              <a lkSidebarMenuButton size="lg" href="#acme" (click)="$event.preventDefault()">
                <div class="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <span class="text-xs font-semibold">A</span>
                </div>
                <span class="font-medium">Acme Inc</span>
              </a>
            </li>
          </ul>
          <ul lkSidebarMenu>
            @for (item of navMain; track item.title) {
              <li lkSidebarMenuItem>
                <a lkSidebarMenuButton [href]="item.url" [isActive]="item.isActive" (click)="$event.preventDefault()">
                  <lk-icon [icon]="item.icon" class="size-4" />
                  <span>{{ item.title }}</span>
                </a>
              </li>
            }
          </ul>
        </lk-sidebar-header>
        <lk-sidebar-content>
          <lk-sidebar-group>
            <lk-sidebar-group-label>Favorites</lk-sidebar-group-label>
            <lk-sidebar-group-content>
              <ul lkSidebarMenu>
                <li lkSidebarMenuItem><a lkSidebarMenuButton href="#pm" (click)="$event.preventDefault()">📊 Project Management</a></li>
                <li lkSidebarMenuItem><a lkSidebarMenuButton href="#roadmap" (click)="$event.preventDefault()">🗺️ Product Roadmap</a></li>
              </ul>
            </lk-sidebar-group-content>
          </lk-sidebar-group>
        </lk-sidebar-content>
        <button lkSidebarRail aria-label="Toggle left sidebar"></button>
      </lk-sidebar>

      <main lkSidebarInset>
        <header class="sticky top-0 flex h-14 shrink-0 items-center gap-2 bg-background">
          <div class="flex flex-1 items-center gap-2 px-3">
            <lk-sidebar-trigger />
            <lk-separator orientation="vertical" class="mr-2 h-4" />
            <lk-breadcrumb>
              <ol lkBreadcrumbList>
                <li lkBreadcrumbItem><span lkBreadcrumbPage class="line-clamp-1">Project Management & Task Tracking</span></li>
              </ol>
            </lk-breadcrumb>
          </div>
        </header>
        <div class="flex flex-1 flex-col gap-4 p-4">
          <div class="mx-auto h-24 w-full max-w-3xl rounded-xl bg-muted/50"></div>
          <div class="mx-auto h-full min-h-[55vh] w-full max-w-3xl rounded-xl bg-muted/50"></div>
        </div>
      </main>

      <lk-sidebar collapsible="none" class="sticky top-0 hidden h-svh border-l lg:flex">
        <lk-sidebar-header class="h-16 border-b border-sidebar-border">
          <ul lkSidebarMenu>
            <li lkSidebarMenuItem>
              <a lkSidebarMenuButton size="lg" href="#profile" (click)="$event.preventDefault()">
                <lk-avatar class="size-8 rounded-lg">
                  <img lkAvatarImage [src]="user.avatar" [alt]="user.name" />
                  <lk-avatar-fallback class="rounded-lg">CN</lk-avatar-fallback>
                </lk-avatar>
                <div class="grid flex-1 text-left text-sm leading-tight">
                  <span class="truncate font-medium">{{ user.name }}</span>
                  <span class="truncate text-xs text-muted-foreground">{{ user.email }}</span>
                </div>
              </a>
            </li>
          </ul>
        </lk-sidebar-header>
        <lk-sidebar-content>
          <lk-sidebar-group class="px-0">
            <lk-sidebar-group-content class="flex justify-center">
              <lk-calendar [(value)]="selectedDate" class="border-0 p-2" />
            </lk-sidebar-group-content>
          </lk-sidebar-group>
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
      </lk-sidebar>
    </lk-sidebar-provider>
  `,
})
export class Sidebar15Component {
  protected readonly PlusIcon = LucidePlus;
  protected readonly user = SIDEBAR_USER;
  protected readonly selectedDate = signal<Date | null>(new Date());

  protected readonly navMain = [
    { title: 'Search', url: '#search', icon: LucideSearch, isActive: false },
    { title: 'Ask AI', url: '#ai', icon: LucideSparkles, isActive: false },
    { title: 'Home', url: '#home', icon: LucideHouse, isActive: true },
    { title: 'Inbox', url: '#inbox', icon: LucideInbox, isActive: false },
    { title: 'Calendar', url: '#calendar', icon: LucideCalendar, isActive: false },
  ];
}
