import { Component } from '@angular/core';
import {
  LucideBookOpen,
  LucideBot,
  LucideChartPie,
  LucideChevronRight,
  LucideChevronsUpDown,
  LucideCommand,
  LucideFrame,
  LucideLifeBuoy,
  LucideLogOut,
  LucideMap,
  LucideSend,
  LucideSettings2,
  LucideSparkles,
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
  LkCollapsible,
  LkCollapsibleContent,
  LkCollapsibleTrigger,
  LkDropdownMenuContent,
  LkDropdownMenuItem,
  LkDropdownMenuSeparator,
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
  LkSidebarMenuAction,
  LkSidebarMenuButton,
  LkSidebarMenuItem,
  LkSidebarMenuSub,
  LkSidebarMenuSubButton,
  LkSidebarMenuSubItem,
  LkSidebarProvider,
  LkSidebarTrigger,
} from 'lk';
import { SIDEBAR_USER } from '../shared/sidebar-data';

@Component({
  selector: 'app-sidebar-08',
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
    LkCollapsible,
    LkCollapsibleContent,
    LkCollapsibleTrigger,
    LkDropdownMenuContent,
    LkDropdownMenuItem,
    LkDropdownMenuSeparator,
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
    LkSidebarMenuAction,
    LkSidebarMenuButton,
    LkSidebarMenuItem,
    LkSidebarMenuSub,
    LkSidebarMenuSubButton,
    LkSidebarMenuSubItem,
    LkSidebarProvider,
    LkSidebarTrigger,
  ],
  template: `
    <lk-sidebar-provider>
      <lk-sidebar variant="inset">
        <lk-sidebar-header>
          <ul lkSidebarMenu>
            <li lkSidebarMenuItem>
              <a lkSidebarMenuButton size="lg" href="#home" (click)="$event.preventDefault()">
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
                <lk-collapsible [open]="item.isActive" class="group/collapsible">
                  <li lkSidebarMenuItem>
                    <a lkSidebarMenuButton [href]="item.url" (click)="$event.preventDefault()">
                      <lk-icon [icon]="item.icon" class="size-4" />
                      <span>{{ item.title }}</span>
                    </a>
                    @if (item.items.length) {
                      <button lkSidebarMenuAction lkCollapsibleTrigger type="button" aria-label="Toggle submenu" class="data-[state=open]:rotate-90">
                        <lk-icon [icon]="ChevronRightIcon" class="size-4" />
                      </button>
                      <lk-collapsible-content>
                        <ul lkSidebarMenuSub>
                          @for (sub of item.items; track sub.title) {
                            <li lkSidebarMenuSubItem>
                              <a lkSidebarMenuSubButton [href]="sub.url" (click)="$event.preventDefault()">
                                <span>{{ sub.title }}</span>
                              </a>
                            </li>
                          }
                        </ul>
                      </lk-collapsible-content>
                    }
                  </li>
                </lk-collapsible>
              }
            </ul>
          </lk-sidebar-group>

          <lk-sidebar-group class="group-data-[collapsible=icon]:hidden">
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
                  <button type="button" lkDropdownMenuItem><lk-icon [icon]="SparklesIcon" class="size-4" /><span>Upgrade to Pro</span></button>
                  <lk-dropdown-menu-separator />
                  <button type="button" lkDropdownMenuItem><lk-icon [icon]="LogOutIcon" class="size-4" /><span>Log out</span></button>
                </lk-dropdown-menu-content>
              </ng-template>
            </li>
          </ul>
        </lk-sidebar-footer>
      </lk-sidebar>
      <main lkSidebarInset>
        <header class="flex h-16 shrink-0 items-center gap-2">
          <div class="flex items-center gap-2 px-4">
            <lk-sidebar-trigger class="-ml-1" />
            <lk-separator orientation="vertical" class="mr-2 h-4" />
            <lk-breadcrumb>
              <ol lkBreadcrumbList>
                <li lkBreadcrumbItem class="hidden md:block">
                  <a lkBreadcrumbLink href="#platform" (click)="$event.preventDefault()">Building Your Application</a>
                </li>
                <li lkBreadcrumbSeparator class="hidden md:block"></li>
                <li lkBreadcrumbItem>
                  <span lkBreadcrumbPage>Data Fetching</span>
                </li>
              </ol>
            </lk-breadcrumb>
          </div>
        </header>
        <div class="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div class="grid auto-rows-min gap-4 md:grid-cols-3">
            <div class="aspect-video rounded-xl bg-muted/50"></div>
            <div class="aspect-video rounded-xl bg-muted/50"></div>
            <div class="aspect-video rounded-xl bg-muted/50"></div>
          </div>
          <div class="min-h-[60vh] flex-1 rounded-xl bg-muted/50"></div>
        </div>
      </main>
    </lk-sidebar-provider>
  `,
})
export class Sidebar08Component {
  protected readonly CommandIcon = LucideCommand;
  protected readonly ChevronRightIcon = LucideChevronRight;
  protected readonly ChevronsIcon = LucideChevronsUpDown;
  protected readonly SparklesIcon = LucideSparkles;
  protected readonly LogOutIcon = LucideLogOut;

  protected readonly user = SIDEBAR_USER;
  protected readonly navMain = [
    {
      title: 'Playground',
      url: '#playground',
      icon: LucideSquareTerminal,
      isActive: true,
      items: [
        { title: 'History', url: '#history' },
        { title: 'Starred', url: '#starred' },
        { title: 'Settings', url: '#settings' },
      ],
    },
    {
      title: 'Models',
      url: '#models',
      icon: LucideBot,
      isActive: false,
      items: [
        { title: 'Genesis', url: '#genesis' },
        { title: 'Explorer', url: '#explorer' },
      ],
    },
    { title: 'Documentation', url: '#docs', icon: LucideBookOpen, isActive: false, items: [] },
    { title: 'Settings', url: '#settings', icon: LucideSettings2, isActive: false, items: [] },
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
