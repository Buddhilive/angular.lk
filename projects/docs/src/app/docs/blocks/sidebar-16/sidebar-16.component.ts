import { Component } from '@angular/core';
import {
  LucideBookOpen,
  LucideBot,
  LucideChartPie,
  LucideCommand,
  LucideFrame,
  LucideLifeBuoy,
  LucideMap,
  LucideSearch,
  LucideSend,
  LucideSettings2,
  LucideSquareTerminal,
} from '@lucide/angular';
import {
  LkAvatar,
  LkAvatarFallback,
  LkAvatarImage,
  LkBreadcrumb,
  LkBreadcrumbItem,
  LkBreadcrumbLink,
  LkBreadcrumbList,
  LkBreadcrumbPage,
  LkBreadcrumbSeparator,
  LkIcon,
  LkInput,
  LkLabel,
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
  LkSidebarTrigger,
} from 'lk';
import { SIDEBAR_USER } from '../shared/sidebar-data';

@Component({
  selector: 'app-sidebar-16',
  imports: [
    LkAvatar,
    LkAvatarFallback,
    LkAvatarImage,
    LkBreadcrumb,
    LkBreadcrumbItem,
    LkBreadcrumbLink,
    LkBreadcrumbList,
    LkBreadcrumbPage,
    LkBreadcrumbSeparator,
    LkIcon,
    LkInput,
    LkLabel,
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
    LkSidebarTrigger,
  ],
  template: `
    <div class="[--header-height:calc(--spacing(14))]">
      <lk-sidebar-provider class="flex flex-col">
        <header class="sticky top-0 z-50 flex w-full items-center border-b bg-background">
          <div class="flex h-(--header-height) w-full items-center gap-2 px-4">
            <lk-sidebar-trigger class="h-8 w-8" />
            <lk-separator orientation="vertical" class="mr-2 h-4" />
            <lk-breadcrumb class="hidden sm:block">
              <ol lkBreadcrumbList>
                <li lkBreadcrumbItem>
                  <a lkBreadcrumbLink href="#docs" (click)="$event.preventDefault()">Building Your Application</a>
                </li>
                <li lkBreadcrumbSeparator></li>
                <li lkBreadcrumbItem><span lkBreadcrumbPage>Data Fetching</span></li>
              </ol>
            </lk-breadcrumb>
            <form class="w-full sm:ml-auto sm:w-auto" (submit)="$event.preventDefault()">
              <div class="relative">
                <label lkLabel for="s16-search" class="sr-only">Search</label>
                <input
                  lkInput
                  id="s16-search"
                  placeholder="Type to search..."
                  class="h-8 pl-7"
                />
                <lk-icon
                  [icon]="SearchIcon"
                  class="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none"
                />
              </div>
            </form>
          </div>
        </header>
        <div class="flex flex-1">
          <lk-sidebar class="top-(--header-height) h-[calc(100svh-var(--header-height))]!">
            <lk-sidebar-header>
              <ul lkSidebarMenu>
                <li lkSidebarMenuItem>
                  <a lkSidebarMenuButton size="lg" href="#acme" (click)="$event.preventDefault()">
                    <div class="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                      <lk-icon [icon]="CommandIcon" class="size-4" />
                    </div>
                    <div class="grid flex-1 text-left text-sm leading-tight">
                      <span class="truncate font-medium">Acme Inc</span>
                      <span class="truncate text-xs text-muted-foreground">Enterprise</span>
                    </div>
                  </a>
                </li>
              </ul>
            </lk-sidebar-header>
            <lk-sidebar-content>
              <lk-sidebar-group>
                <lk-sidebar-group-label>Platform</lk-sidebar-group-label>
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
              </lk-sidebar-group>
              <lk-sidebar-group>
                <lk-sidebar-group-label>Projects</lk-sidebar-group-label>
                <ul lkSidebarMenu>
                  @for (project of projects; track project.name) {
                    <li lkSidebarMenuItem>
                      <a lkSidebarMenuButton [href]="project.url" (click)="$event.preventDefault()">
                        <lk-icon [icon]="project.icon" class="size-4" />
                        <span>{{ project.name }}</span>
                      </a>
                    </li>
                  }
                </ul>
              </lk-sidebar-group>
              <lk-sidebar-group class="mt-auto">
                <lk-sidebar-group-content>
                  <ul lkSidebarMenu>
                    @for (item of navSecondary; track item.title) {
                      <li lkSidebarMenuItem>
                        <a lkSidebarMenuButton size="sm" [href]="item.url" (click)="$event.preventDefault()">
                          <lk-icon [icon]="item.icon" class="size-4" />
                          <span>{{ item.title }}</span>
                        </a>
                      </li>
                    }
                  </ul>
                </lk-sidebar-group-content>
              </lk-sidebar-group>
            </lk-sidebar-content>
            <lk-sidebar-footer>
              <ul lkSidebarMenu>
                <li lkSidebarMenuItem>
                  <a lkSidebarMenuButton size="lg" href="#user" (click)="$event.preventDefault()">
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
            </lk-sidebar-footer>
          </lk-sidebar>
          <main lkSidebarInset>
            <div class="flex flex-1 flex-col gap-4 p-4">
              <div class="grid auto-rows-min gap-4 md:grid-cols-3">
                <div class="aspect-video rounded-xl bg-muted/50"></div>
                <div class="aspect-video rounded-xl bg-muted/50"></div>
                <div class="aspect-video rounded-xl bg-muted/50"></div>
              </div>
              <div class="min-h-[60vh] flex-1 rounded-xl bg-muted/50"></div>
            </div>
          </main>
        </div>
      </lk-sidebar-provider>
    </div>
  `,
})
export class Sidebar16Component {
  protected readonly SearchIcon = LucideSearch;
  protected readonly CommandIcon = LucideCommand;
  protected readonly user = SIDEBAR_USER;

  protected readonly navMain = [
    { title: 'Playground', url: '#playground', icon: LucideSquareTerminal, isActive: true },
    { title: 'Models', url: '#models', icon: LucideBot, isActive: false },
    { title: 'Documentation', url: '#docs', icon: LucideBookOpen, isActive: false },
    { title: 'Settings', url: '#settings', icon: LucideSettings2, isActive: false },
  ];
  protected readonly projects = [
    { name: 'Design Engineering', url: '#design', icon: LucideFrame },
    { name: 'Sales & Marketing', url: '#sales', icon: LucideChartPie },
    { name: 'Travel', url: '#travel', icon: LucideMap },
  ];
  protected readonly navSecondary = [
    { title: 'Support', url: '#support', icon: LucideLifeBuoy },
    { title: 'Feedback', url: '#feedback', icon: LucideSend },
  ];
}
