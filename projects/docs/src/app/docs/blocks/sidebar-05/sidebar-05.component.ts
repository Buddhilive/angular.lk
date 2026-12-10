import { Component, signal } from '@angular/core';
import {
  LucideGalleryVerticalEnd,
  LucideMinus,
  LucidePlus,
  LucideSearch,
} from '@lucide/angular';
import {
  LkBreadcrumb,
  LkBreadcrumbItem,
  LkBreadcrumbLink,
  LkBreadcrumbList,
  LkBreadcrumbPage,
  LkBreadcrumbSeparator,
  LkCollapsible,
  LkCollapsibleContent,
  LkCollapsibleTrigger,
  LkIcon,
  LkLabel,
  LkSeparator,
  LkSidebar,
  LkSidebarContent,
  LkSidebarGroup,
  LkSidebarGroupContent,
  LkSidebarHeader,
  LkSidebarInput,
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
} from 'lk';
import { SIDEBAR_DOCS_NAV } from '../shared/sidebar-data';

@Component({
  selector: 'app-sidebar-05',
  imports: [
    LkBreadcrumb,
    LkBreadcrumbItem,
    LkBreadcrumbLink,
    LkBreadcrumbList,
    LkBreadcrumbPage,
    LkBreadcrumbSeparator,
    LkCollapsible,
    LkCollapsibleContent,
    LkCollapsibleTrigger,
    LkIcon,
    LkLabel,
    LkSeparator,
    LkSidebar,
    LkSidebarContent,
    LkSidebarGroup,
    LkSidebarGroupContent,
    LkSidebarHeader,
    LkSidebarInput,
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
          <form (submit)="$event.preventDefault()">
            <lk-sidebar-group class="py-0">
              <lk-sidebar-group-content class="relative">
                <label lkLabel for="s05-search" class="sr-only">Search</label>
                <input lkSidebarInput id="s05-search" placeholder="Search the docs..." class="pl-8" />
                <lk-icon
                  [icon]="SearchIcon"
                  class="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none"
                />
              </lk-sidebar-group-content>
            </lk-sidebar-group>
          </form>
        </lk-sidebar-header>
        <lk-sidebar-content>
          <lk-sidebar-group>
            <ul lkSidebarMenu>
              @for (group of navGroups; track group.title; let idx = $index) {
                <lk-collapsible [open]="idx === 1" class="group/collapsible">
                  <li lkSidebarMenuItem>
                    <button lkSidebarMenuButton lkCollapsibleTrigger type="button">
                      {{ group.title }}
                      <lk-icon [icon]="PlusIcon" class="ml-auto size-4 group-data-[state=open]/collapsible:hidden" />
                      <lk-icon [icon]="MinusIcon" class="ml-auto hidden size-4 group-data-[state=open]/collapsible:block" />
                    </button>
                    @if (group.items.length) {
                      <lk-collapsible-content>
                        <ul lkSidebarMenuSub>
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
                      </lk-collapsible-content>
                    }
                  </li>
                </lk-collapsible>
              }
            </ul>
          </lk-sidebar-group>
        </lk-sidebar-content>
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
export class Sidebar05Component {
  protected readonly BrandIcon = LucideGalleryVerticalEnd;
  protected readonly SearchIcon = LucideSearch;
  protected readonly PlusIcon = LucidePlus;
  protected readonly MinusIcon = LucideMinus;

  protected readonly navGroups = SIDEBAR_DOCS_NAV;
  protected readonly activeItem = signal('Data Fetching');
}
