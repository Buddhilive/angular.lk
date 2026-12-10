import { Component, signal } from '@angular/core';
import {
  LucideBlocks,
  LucideCalendar,
  LucideChevronDown,
  LucideChevronRight,
  LucideEllipsis,
  LucideHouse,
  LucideInbox,
  LucideMessageCircleQuestionMark,
  LucideSearch,
  LucideSettings2,
  LucideSparkles,
  LucideStar,
  LucideTrash,
} from '@lucide/angular';
import {
  LkBreadcrumb,
  LkBreadcrumbItem,
  LkBreadcrumbList,
  LkBreadcrumbPage,
  LkButton,
  LkCollapsible,
  LkCollapsibleContent,
  LkCollapsibleTrigger,
  LkDropdownMenuContent,
  LkDropdownMenuItem,
  LkDropdownMenuTrigger,
  LkIcon,
  LkPopover,
  LkPopoverContent,
  LkPopoverTrigger,
  LkSeparator,
  LkSidebar,
  LkSidebarContent,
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
  LkSidebarRail,
  LkSidebarTrigger,
} from 'lk';

@Component({
  selector: 'app-sidebar-10',
  imports: [
    LkBreadcrumb,
    LkBreadcrumbItem,
    LkBreadcrumbList,
    LkBreadcrumbPage,
    LkButton,
    LkCollapsible,
    LkCollapsibleContent,
    LkCollapsibleTrigger,
    LkDropdownMenuContent,
    LkDropdownMenuItem,
    LkDropdownMenuTrigger,
    LkIcon,
    LkPopover,
    LkPopoverContent,
    LkPopoverTrigger,
    LkSeparator,
    LkSidebar,
    LkSidebarContent,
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
    LkSidebarRail,
    LkSidebarTrigger,
  ],
  template: `
    <lk-sidebar-provider>
      <lk-sidebar class="border-r-0">
        <lk-sidebar-header>
          <ul lkSidebarMenu>
            <li lkSidebarMenuItem>
              <button lkSidebarMenuButton type="button" [lkDropdownMenuTrigger]="wsMenu" class="w-fit px-1.5">
                <div class="flex aspect-square size-5 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
                  <span class="text-xs font-semibold">A</span>
                </div>
                <span class="truncate font-medium">{{ activeWorkspace() }}</span>
                <lk-icon [icon]="ChevronDownIcon" class="size-3.5 opacity-50" />
              </button>
              <ng-template #wsMenu>
                <lk-dropdown-menu-content class="w-56">
                  @for (ws of ['Acme Inc', 'Acme Corp.', 'Evil Corp.']; track ws) {
                    <button type="button" lkDropdownMenuItem (click)="activeWorkspace.set(ws)">{{ ws }}</button>
                  }
                </lk-dropdown-menu-content>
              </ng-template>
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
          <lk-sidebar-group class="group-data-[collapsible=icon]:hidden">
            <lk-sidebar-group-label>Favorites</lk-sidebar-group-label>
            <ul lkSidebarMenu>
              @for (fav of favorites; track fav.name) {
                <li lkSidebarMenuItem>
                  <a lkSidebarMenuButton [href]="fav.url" (click)="$event.preventDefault()">
                    <span>{{ fav.emoji }}</span>
                    <span>{{ fav.name }}</span>
                  </a>
                </li>
              }
            </ul>
          </lk-sidebar-group>

          <lk-sidebar-group>
            <lk-sidebar-group-label>Workspaces</lk-sidebar-group-label>
            <lk-sidebar-group-content>
              <ul lkSidebarMenu>
                @for (ws of workspaces; track ws.name) {
                  <lk-collapsible class="group/collapsible">
                    <li lkSidebarMenuItem>
                      <a lkSidebarMenuButton [href]="'#' + ws.name" (click)="$event.preventDefault()">
                        <span>{{ ws.emoji }}</span>
                        <span>{{ ws.name }}</span>
                      </a>
                      <button lkSidebarMenuAction lkCollapsibleTrigger type="button" aria-label="Toggle workspace pages">
                        <lk-icon [icon]="ChevronRightIcon" class="size-4" />
                      </button>
                      <lk-collapsible-content>
                        <ul lkSidebarMenuSub>
                          @for (page of ws.pages; track page.name) {
                            <li lkSidebarMenuSubItem>
                              <a lkSidebarMenuSubButton [href]="'#' + page.name" (click)="$event.preventDefault()">
                                <span>{{ page.emoji }}</span>
                                <span>{{ page.name }}</span>
                              </a>
                            </li>
                          }
                        </ul>
                      </lk-collapsible-content>
                    </li>
                  </lk-collapsible>
                }
              </ul>
            </lk-sidebar-group-content>
          </lk-sidebar-group>

          <lk-sidebar-group class="mt-auto">
            <lk-sidebar-group-content>
              <ul lkSidebarMenu>
                @for (item of navSecondary; track item.title) {
                  <li lkSidebarMenuItem>
                    <a lkSidebarMenuButton [href]="item.url" (click)="$event.preventDefault()">
                      <lk-icon [icon]="item.icon" class="size-4" />
                      <span>{{ item.title }}</span>
                    </a>
                  </li>
                }
              </ul>
            </lk-sidebar-group-content>
          </lk-sidebar-group>
        </lk-sidebar-content>
        <button lkSidebarRail aria-label="Toggle sidebar"></button>
      </lk-sidebar>

      <main lkSidebarInset>
        <header class="flex h-14 shrink-0 items-center gap-2">
          <div class="flex flex-1 items-center gap-2 px-3">
            <lk-sidebar-trigger />
            <lk-separator orientation="vertical" class="mr-2 h-4" />
            <lk-breadcrumb>
              <ol lkBreadcrumbList>
                <li lkBreadcrumbItem>
                  <span lkBreadcrumbPage class="line-clamp-1">Project Management & Task Tracking</span>
                </li>
              </ol>
            </lk-breadcrumb>
          </div>
          <div class="ml-auto flex items-center gap-2 px-3 text-sm">
            <span class="hidden font-medium text-muted-foreground md:inline-block">Edit Oct 08</span>
            <button lkButton variant="ghost" size="icon" type="button" aria-label="Favorite" (click)="starred.set(!starred())">
              <lk-icon [icon]="StarIcon" [class]="starred() ? 'size-4 fill-current' : 'size-4'" />
            </button>
            <lk-popover>
              <button lkButton variant="ghost" size="icon" lkPopoverTrigger type="button" aria-label="More actions">
                <lk-icon [icon]="MoreIcon" class="size-4" />
              </button>
              <lk-popover-content class="w-48 p-2 text-sm">
                <p class="font-medium">Page Actions</p>
                <p class="mt-1 text-xs text-muted-foreground">Duplicate, export, or view history.</p>
              </lk-popover-content>
            </lk-popover>
          </div>
        </header>
        <div class="flex flex-1 flex-col gap-4 px-4 py-10">
          <div class="mx-auto h-24 w-full max-w-3xl rounded-xl bg-muted/50"></div>
          <div class="mx-auto h-full min-h-[50vh] w-full max-w-3xl rounded-xl bg-muted/50"></div>
        </div>
      </main>
    </lk-sidebar-provider>
  `,
})
export class Sidebar10Component {
  protected readonly ChevronDownIcon = LucideChevronDown;
  protected readonly ChevronRightIcon = LucideChevronRight;
  protected readonly StarIcon = LucideStar;
  protected readonly MoreIcon = LucideEllipsis;

  protected readonly activeWorkspace = signal('Acme Inc');
  protected readonly starred = signal(false);

  protected readonly navMain = [
    { title: 'Search', url: '#search', icon: LucideSearch, isActive: false },
    { title: 'Ask AI', url: '#ai', icon: LucideSparkles, isActive: false },
    { title: 'Home', url: '#home', icon: LucideHouse, isActive: true },
    { title: 'Inbox', url: '#inbox', icon: LucideInbox, isActive: false },
  ];
  protected readonly navSecondary = [
    { title: 'Calendar', url: '#calendar', icon: LucideCalendar },
    { title: 'Settings', url: '#settings', icon: LucideSettings2 },
    { title: 'Templates', url: '#templates', icon: LucideBlocks },
    { title: 'Trash', url: '#trash', icon: LucideTrash },
    { title: 'Help', url: '#help', icon: LucideMessageCircleQuestionMark },
  ];
  protected readonly favorites = [
    { name: 'Project Management & Task Tracking', url: '#pm', emoji: '📊' },
    { name: 'Family Recipe Collection & Meal Planning', url: '#recipes', emoji: '🍳' },
    { name: 'Fitness Tracker & Workout Routines', url: '#fitness', emoji: '💪' },
  ];
  protected readonly workspaces = [
    {
      name: 'Personal Life Management',
      emoji: '🏠',
      pages: [
        { name: 'Daily Journal & Reflection', emoji: '📔' },
        { name: 'Health & Wellness Tracker', emoji: '🍏' },
      ],
    },
    {
      name: 'Professional Development',
      emoji: '💼',
      pages: [
        { name: 'Career Objectives & Milestones', emoji: '🎯' },
        { name: 'Skill Acquisition & Training Log', emoji: '📚' },
      ],
    },
  ];
}
