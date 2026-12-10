import { Component, signal } from '@angular/core';
import { LucideGalleryVerticalEnd } from '@lucide/angular';
import {
  LkBreadcrumb,
  LkBreadcrumbItem,
  LkBreadcrumbLink,
  LkBreadcrumbList,
  LkBreadcrumbPage,
  LkBreadcrumbSeparator,
  LkIcon,
  LkSeparator,
  LkSidebar,
  LkSidebarContent,
  LkSidebarGroup,
  LkSidebarHeader,
  LkSidebarInset,
  LkSidebarMenu,
  LkSidebarMenuButton,
  LkSidebarMenuItem,
  LkSidebarMenuSub,
  LkSidebarMenuSubButton,
  LkSidebarMenuSubItem,
  LkSidebarProvider,
  LkSidebarTrigger,
} from 'lk';
import { SIDEBAR_DOCS_NAV } from '../shared/sidebar-data';

@Component({
  selector: 'app-sidebar-04',
  imports: [
    LkBreadcrumb,
    LkBreadcrumbItem,
    LkBreadcrumbLink,
    LkBreadcrumbList,
    LkBreadcrumbPage,
    LkBreadcrumbSeparator,
    LkIcon,
    LkSeparator,
    LkSidebar,
    LkSidebarContent,
    LkSidebarGroup,
    LkSidebarHeader,
    LkSidebarInset,
    LkSidebarMenu,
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
      <lk-sidebar variant="floating">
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
            <ul lkSidebarMenu class="gap-2">
              @for (group of navGroups; track group.title) {
                <li lkSidebarMenuItem>
                  <a lkSidebarMenuButton [href]="group.url" (click)="$event.preventDefault()" class="font-medium">
                    {{ group.title }}
                  </a>
                  @if (group.items.length) {
                    <ul lkSidebarMenuSub class="ml-0 border-l-0 px-1.5">
                      @for (item of group.items; track item.title) {
                        <li lkSidebarMenuSubItem>
                          <a
                            lkSidebarMenuSubButton
                            [href]="item.url"
                            [isActive]="activeItem() === item.title"
                            (click)="$event.preventDefault(); activeItem.set(item.title)"
                          >
                            {{ item.title }}
                          </a>
                        </li>
                      }
                    </ul>
                  }
                </li>
              }
            </ul>
          </lk-sidebar-group>
        </lk-sidebar-content>
      </lk-sidebar>
      <main lkSidebarInset>
        <header class="flex h-16 shrink-0 items-center gap-2 px-4">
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
export class Sidebar04Component {
  protected readonly BrandIcon = LucideGalleryVerticalEnd;
  protected readonly navGroups = SIDEBAR_DOCS_NAV;
  protected readonly activeItem = signal('Data Fetching');
}
