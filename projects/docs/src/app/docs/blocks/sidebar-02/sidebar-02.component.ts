import { Component, signal } from '@angular/core';
import {
  LucideCheck,
  LucideChevronRight,
  LucideChevronsUpDown,
  LucideGalleryVerticalEnd,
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
  LkDropdownMenuContent,
  LkDropdownMenuItem,
  LkDropdownMenuTrigger,
  LkIcon,
  LkLabel,
  LkSeparator,
  LkSidebar,
  LkSidebarContent,
  LkSidebarGroup,
  LkSidebarGroupContent,
  LkSidebarGroupLabel,
  LkSidebarHeader,
  LkSidebarInput,
  LkSidebarInset,
  LkSidebarMenu,
  LkSidebarMenuButton,
  LkSidebarMenuItem,
  LkSidebarProvider,
  LkSidebarRail,
  LkSidebarTrigger,
} from 'lk';
import { SIDEBAR_DOCS_NAV, SIDEBAR_VERSIONS } from '../shared/sidebar-data';

@Component({
  selector: 'app-sidebar-02',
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
    LkDropdownMenuContent,
    LkDropdownMenuItem,
    LkDropdownMenuTrigger,
    LkIcon,
    LkLabel,
    LkSeparator,
    LkSidebar,
    LkSidebarContent,
    LkSidebarGroup,
    LkSidebarGroupContent,
    LkSidebarGroupLabel,
    LkSidebarHeader,
    LkSidebarInput,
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
              <button lkSidebarMenuButton size="lg" type="button" [lkDropdownMenuTrigger]="versionMenu">
                <div class="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <lk-icon [icon]="BrandIcon" class="size-4" />
                </div>
                <div class="flex flex-col gap-0.5 leading-none text-left">
                  <span class="font-medium">Documentation</span>
                  <span class="text-xs text-muted-foreground">v{{ selectedVersion() }}</span>
                </div>
                <lk-icon [icon]="ChevronsIcon" class="ml-auto size-4" />
              </button>
              <ng-template #versionMenu>
                <lk-dropdown-menu-content class="w-56">
                  @for (version of versions; track version) {
                    <button type="button" lkDropdownMenuItem (click)="selectedVersion.set(version)">
                      <span>v{{ version }}</span>
                      @if (version === selectedVersion()) {
                        <lk-icon [icon]="CheckIcon" class="ml-auto size-4" />
                      }
                    </button>
                  }
                </lk-dropdown-menu-content>
              </ng-template>
            </li>
          </ul>
          <form (submit)="$event.preventDefault()">
            <lk-sidebar-group class="py-0">
              <lk-sidebar-group-content class="relative">
                <label lkLabel for="s02-search" class="sr-only">Search</label>
                <input lkSidebarInput id="s02-search" placeholder="Search the docs..." class="pl-8" />
                <lk-icon
                  [icon]="SearchIcon"
                  class="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none"
                />
              </lk-sidebar-group-content>
            </lk-sidebar-group>
          </form>
        </lk-sidebar-header>
        <lk-sidebar-content class="gap-0">
          @for (group of navGroups; track group.title) {
            <lk-collapsible [open]="true" class="group/collapsible">
              <lk-sidebar-group>
                <lk-sidebar-group-label class="group/label text-sm text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
                  <button lkCollapsibleTrigger type="button" class="flex w-full items-center">
                    {{ group.title }}
                    <lk-icon
                      [icon]="ChevronIcon"
                      class="ml-auto size-4 transition-transform group-data-[state=open]/collapsible:rotate-90"
                    />
                  </button>
                </lk-sidebar-group-label>
                <lk-collapsible-content>
                  <lk-sidebar-group-content>
                    <ul lkSidebarMenu>
                      @for (item of group.items; track item.title) {
                        <li lkSidebarMenuItem>
                          <a
                            lkSidebarMenuButton
                            [href]="item.url"
                            [isActive]="activeItem() === item.title"
                            (click)="$event.preventDefault(); activeItem.set(item.title)"
                          >
                            {{ item.title }}
                          </a>
                        </li>
                      }
                    </ul>
                  </lk-sidebar-group-content>
                </lk-collapsible-content>
              </lk-sidebar-group>
            </lk-collapsible>
          }
        </lk-sidebar-content>
        <button lkSidebarRail aria-label="Toggle sidebar"></button>
      </lk-sidebar>
      <main lkSidebarInset>
        <header class="sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b bg-background px-4">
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
          @for (row of [1, 2, 3, 4, 5, 6]; track row) {
            <div class="aspect-video h-12 w-full rounded-lg bg-muted/50"></div>
          }
        </div>
      </main>
    </lk-sidebar-provider>
  `,
})
export class Sidebar02Component {
  protected readonly BrandIcon = LucideGalleryVerticalEnd;
  protected readonly ChevronsIcon = LucideChevronsUpDown;
  protected readonly CheckIcon = LucideCheck;
  protected readonly SearchIcon = LucideSearch;
  protected readonly ChevronIcon = LucideChevronRight;

  protected readonly versions = SIDEBAR_VERSIONS;
  protected readonly navGroups = SIDEBAR_DOCS_NAV;
  protected readonly selectedVersion = signal(SIDEBAR_VERSIONS[0]);
  protected readonly activeItem = signal('Data Fetching');
}
