import { Component, computed, signal } from '@angular/core';
import {
  LucideCheck,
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
  selector: 'app-sidebar-01',
  imports: [
    LkBreadcrumb,
    LkBreadcrumbItem,
    LkBreadcrumbLink,
    LkBreadcrumbList,
    LkBreadcrumbPage,
    LkBreadcrumbSeparator,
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
              <button
                lkSidebarMenuButton
                size="lg"
                type="button"
                [lkDropdownMenuTrigger]="versionMenu"
                class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
              >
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
                    <button
                      type="button"
                      lkDropdownMenuItem
                      (click)="selectedVersion.set(version)"
                    >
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
                <label lkLabel for="s01-search" class="sr-only">Search</label>
                <input
                  lkSidebarInput
                  id="s01-search"
                  placeholder="Search the docs..."
                  class="pl-8"
                  [value]="query()"
                  (input)="query.set($any($event.target).value)"
                />
                <lk-icon
                  [icon]="SearchIcon"
                  class="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none"
                />
              </lk-sidebar-group-content>
            </lk-sidebar-group>
          </form>
        </lk-sidebar-header>
        <lk-sidebar-content>
          @for (group of filteredNav(); track group.title) {
            <lk-sidebar-group>
              <lk-sidebar-group-label>{{ group.title }}</lk-sidebar-group-label>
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
            </lk-sidebar-group>
          }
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
export class Sidebar01Component {
  protected readonly BrandIcon = LucideGalleryVerticalEnd;
  protected readonly ChevronsIcon = LucideChevronsUpDown;
  protected readonly CheckIcon = LucideCheck;
  protected readonly SearchIcon = LucideSearch;

  protected readonly versions = SIDEBAR_VERSIONS;
  protected readonly selectedVersion = signal(SIDEBAR_VERSIONS[0]);
  protected readonly activeItem = signal('Data Fetching');
  protected readonly query = signal('');

  protected readonly filteredNav = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return SIDEBAR_DOCS_NAV;
    return SIDEBAR_DOCS_NAV.map((group) => ({
      ...group,
      items: group.items.filter((item) => item.title.toLowerCase().includes(q)),
    })).filter((group) => group.items.length > 0);
  });
}
