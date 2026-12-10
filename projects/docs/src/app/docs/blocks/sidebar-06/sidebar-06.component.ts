import { Component, signal } from '@angular/core';
import { LucideEllipsis, LucideGalleryVerticalEnd } from '@lucide/angular';
import {
  LkBreadcrumb,
  LkBreadcrumbItem,
  LkBreadcrumbLink,
  LkBreadcrumbList,
  LkBreadcrumbPage,
  LkBreadcrumbSeparator,
  LkButton,
  LkCard,
  LkCardContent,
  LkCardDescription,
  LkCardHeader,
  LkCardTitle,
  LkDropdownMenuContent,
  LkDropdownMenuItem,
  LkDropdownMenuTrigger,
  LkIcon,
  LkInput,
  LkSeparator,
  LkSidebar,
  LkSidebarContent,
  LkSidebarFooter,
  LkSidebarGroup,
  LkSidebarHeader,
  LkSidebarInset,
  LkSidebarMenu,
  LkSidebarMenuButton,
  LkSidebarMenuItem,
  LkSidebarProvider,
  LkSidebarRail,
  LkSidebarTrigger,
} from 'lk';
import { SIDEBAR_DOCS_NAV } from '../shared/sidebar-data';

@Component({
  selector: 'app-sidebar-06',
  imports: [
    LkBreadcrumb,
    LkBreadcrumbItem,
    LkBreadcrumbLink,
    LkBreadcrumbList,
    LkBreadcrumbPage,
    LkBreadcrumbSeparator,
    LkButton,
    LkCard,
    LkCardContent,
    LkCardDescription,
    LkCardHeader,
    LkCardTitle,
    LkDropdownMenuContent,
    LkDropdownMenuItem,
    LkDropdownMenuTrigger,
    LkIcon,
    LkInput,
    LkSeparator,
    LkSidebar,
    LkSidebarContent,
    LkSidebarFooter,
    LkSidebarGroup,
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
      <lk-sidebar>
        <lk-sidebar-header>
          <ul lkSidebarMenu>
            <li lkSidebarMenuItem>
              <a lkSidebarMenuButton size="lg" href="#docs" (click)="$event.preventDefault()">
                <div class="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <lk-icon [icon]="BrandIcon" class="size-4" />
                </div>
                <div class="flex flex-col gap-0.5 leading-none">
                  <span class="font-medium">Documentation</span>
                  <span class="text-xs text-muted-foreground">v1.0.0</span>
                </div>
              </a>
            </li>
          </ul>
        </lk-sidebar-header>
        <lk-sidebar-content>
          <lk-sidebar-group>
            <ul lkSidebarMenu>
              @for (group of navGroups; track group.title) {
                <li lkSidebarMenuItem>
                  <button lkSidebarMenuButton type="button" [lkDropdownMenuTrigger]="groupMenu">
                    {{ group.title }}
                    <lk-icon [icon]="MoreIcon" class="ml-auto size-4" />
                  </button>
                  <ng-template #groupMenu>
                    <lk-dropdown-menu-content class="min-w-56 rounded-lg">
                      @for (item of group.items; track item.title) {
                        <button
                          type="button"
                          lkDropdownMenuItem
                          (click)="activeItem.set(item.title)"
                        >
                          {{ item.title }}
                        </button>
                      }
                    </lk-dropdown-menu-content>
                  </ng-template>
                </li>
              }
            </ul>
          </lk-sidebar-group>
        </lk-sidebar-content>
        <lk-sidebar-footer>
          <div class="p-1">
            <lk-card class="gap-2 py-4 shadow-none">
              <lk-card-header class="px-4">
                <lk-card-title class="text-sm">Subscribe to our newsletter</lk-card-title>
                <lk-card-description>
                  Opt-in to receive updates and news about the sidebar.
                </lk-card-description>
              </lk-card-header>
              <lk-card-content class="px-4">
                <form class="grid gap-2.5" (submit)="subscribed.set(true); $event.preventDefault()">
                  <input lkInput type="email" placeholder="Email" aria-label="Newsletter email" class="bg-background" required />
                  <button lkButton type="submit" size="sm" class="w-full bg-sidebar-primary text-sidebar-primary-foreground">
                    Subscribe
                  </button>
                  @if (subscribed()) {
                    <p role="status" class="text-xs text-muted-foreground">Subscribed!</p>
                  }
                </form>
              </lk-card-content>
            </lk-card>
          </div>
        </lk-sidebar-footer>
        <button lkSidebarRail aria-label="Toggle sidebar"></button>
      </lk-sidebar>
      <main lkSidebarInset>
        <header class="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <lk-sidebar-trigger class="-ml-1" />
          <lk-separator orientation="vertical" class="mr-2 h-4" />
          <lk-breadcrumb>
            <ol lkBreadcrumbList>
              <li lkBreadcrumbItem class="hidden md:block">
                <a lkBreadcrumbLink href="#docs" (click)="$event.preventDefault()">
                  Building Your Application
                </a>
              </li>
              <li lkBreadcrumbSeparator class="hidden md:block"></li>
              <li lkBreadcrumbItem>
                <span lkBreadcrumbPage>{{ activeItem() }}</span>
              </li>
            </ol>
          </lk-breadcrumb>
        </header>
        <div class="flex flex-1 flex-col gap-4 p-4">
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
export class Sidebar06Component {
  protected readonly BrandIcon = LucideGalleryVerticalEnd;
  protected readonly MoreIcon = LucideEllipsis;
  protected readonly navGroups = SIDEBAR_DOCS_NAV;
  protected readonly activeItem = signal('Data Fetching');
  protected readonly subscribed = signal(false);
}
