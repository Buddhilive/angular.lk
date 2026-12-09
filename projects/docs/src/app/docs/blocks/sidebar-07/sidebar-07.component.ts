import { Component, signal } from '@angular/core';
import {
  LucideAudioWaveform,
  LucideBadgeCheck,
  LucideBell,
  LucideBookOpen,
  LucideBot,
  LucideChartPie,
  LucideChevronRight,
  LucideChevronsUpDown,
  LucideCommand,
  LucideCreditCard,
  LucideEllipsis,
  LucideFolder,
  LucideForward,
  LucideFrame,
  LucideGalleryVerticalEnd,
  LucideLogOut,
  LucideMap,
  LucidePlus,
  LucideSettings2,
  LucideSparkles,
  LucideSquareTerminal,
  LucideTrash,
} from '@lucide/angular';
import {
  injectIsMobile,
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
  LkDropdownMenuGroup,
  LkDropdownMenuItem,
  LkDropdownMenuLabel,
  LkDropdownMenuSeparator,
  LkDropdownMenuShortcut,
  LkDropdownMenuTrigger,
  LkIcon,
  LkSeparator,
  LkSidebar,
  LkSidebarContent,
  LkSidebarFooter,
  LkSidebarGroup,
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
import { SIDEBAR_USER } from '../shared/sidebar-data';

@Component({
  selector: 'app-sidebar-07',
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
    LkDropdownMenuGroup,
    LkDropdownMenuItem,
    LkDropdownMenuLabel,
    LkDropdownMenuSeparator,
    LkDropdownMenuShortcut,
    LkDropdownMenuTrigger,
    LkIcon,
    LkSeparator,
    LkSidebar,
    LkSidebarContent,
    LkSidebarFooter,
    LkSidebarGroup,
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
      <lk-sidebar collapsible="icon">
        <lk-sidebar-header>
          <ul lkSidebarMenu>
            <li lkSidebarMenuItem>
              <button
                lkSidebarMenuButton
                size="lg"
                type="button"
                [lkDropdownMenuTrigger]="teamMenu"
                [side]="isMobile() ? 'bottom' : 'right'"
                align="start"
                [sideOffset]="4"
                class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
              >
                <div class="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <lk-icon [icon]="activeTeam().logo" class="size-4" />
                </div>
                <div class="grid flex-1 text-left text-sm leading-tight">
                  <span class="truncate font-medium">{{ activeTeam().name }}</span>
                  <span class="truncate text-xs text-muted-foreground">{{ activeTeam().plan }}</span>
                </div>
                <lk-icon [icon]="ChevronsIcon" class="ml-auto size-4" />
              </button>
              <ng-template #teamMenu>
                <lk-dropdown-menu-content class="min-w-56 rounded-lg">
                  <lk-dropdown-menu-label class="text-xs text-muted-foreground">Teams</lk-dropdown-menu-label>
                  @for (team of teams; track team.name; let idx = $index) {
                    <button type="button" lkDropdownMenuItem (click)="activeTeam.set(team)" class="gap-2 p-2">
                      <div class="flex size-6 items-center justify-center rounded-md border">
                        <lk-icon [icon]="team.logo" class="size-3.5 shrink-0" />
                      </div>
                      <span>{{ team.name }}</span>
                      <span lkDropdownMenuShortcut>⌘{{ idx + 1 }}</span>
                    </button>
                  }
                  <lk-dropdown-menu-separator />
                  <button type="button" lkDropdownMenuItem class="gap-2 p-2">
                    <div class="flex size-6 items-center justify-center rounded-md border bg-transparent">
                      <lk-icon [icon]="PlusIcon" class="size-4" />
                    </div>
                    <span class="font-medium text-muted-foreground">Add team</span>
                  </button>
                </lk-dropdown-menu-content>
              </ng-template>
            </li>
          </ul>
        </lk-sidebar-header>

        <lk-sidebar-content>
          <lk-sidebar-group>
            <lk-sidebar-group-label>Platform</lk-sidebar-group-label>
            <ul lkSidebarMenu>
              @for (item of navMain; track item.title) {
                <li lkSidebarMenuItem lkCollapsible [open]="item.isActive" class="group/collapsible">
                  <button lkSidebarMenuButton lkCollapsibleTrigger type="button" [tooltip]="item.title">
                    <lk-icon [icon]="item.icon" class="size-4" />
                    <span>{{ item.title }}</span>
                    <lk-icon [icon]="ChevronRightIcon" class="ml-auto size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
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
                </li>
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
                  <button
                    lkSidebarMenuAction
                    [showOnHover]="true"
                    type="button"
                    [lkDropdownMenuTrigger]="projMenu"
                    [side]="isMobile() ? 'bottom' : 'right'"
                    [align]="isMobile() ? 'end' : 'start'"
                    aria-label="More"
                  >
                    <lk-icon [icon]="MoreIcon" class="size-4" />
                    <span class="sr-only">More</span>
                  </button>
                  <ng-template #projMenu>
                    <lk-dropdown-menu-content class="w-48 rounded-lg">
                      <button type="button" lkDropdownMenuItem><lk-icon [icon]="FolderIcon" class="size-4 text-muted-foreground" /><span>View Project</span></button>
                      <button type="button" lkDropdownMenuItem><lk-icon [icon]="ForwardIcon" class="size-4 text-muted-foreground" /><span>Share Project</span></button>
                      <lk-dropdown-menu-separator />
                      <button type="button" lkDropdownMenuItem variant="destructive"><lk-icon [icon]="TrashIcon" class="size-4" /><span>Delete Project</span></button>
                    </lk-dropdown-menu-content>
                  </ng-template>
                </li>
              }
              <li lkSidebarMenuItem>
                <button lkSidebarMenuButton type="button" class="text-sidebar-foreground/70">
                  <lk-icon [icon]="MoreIcon" class="size-4 text-sidebar-foreground/70" />
                  <span>More</span>
                </button>
              </li>
            </ul>
          </lk-sidebar-group>
        </lk-sidebar-content>

        <lk-sidebar-footer>
          <ul lkSidebarMenu>
            <li lkSidebarMenuItem>
              <button
                lkSidebarMenuButton
                size="lg"
                type="button"
                [lkDropdownMenuTrigger]="userMenu"
                [side]="isMobile() ? 'bottom' : 'right'"
                align="end"
                [sideOffset]="4"
                class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
              >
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
                  <lk-dropdown-menu-label class="p-0 font-normal">
                    <div class="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                      <lk-avatar class="size-8 rounded-lg">
                        <img lkAvatarImage [src]="user.avatar" [alt]="user.name" />
                        <lk-avatar-fallback class="rounded-lg">CN</lk-avatar-fallback>
                      </lk-avatar>
                      <div class="grid flex-1 text-left text-sm leading-tight">
                        <span class="truncate font-medium">{{ user.name }}</span>
                        <span class="truncate text-xs text-muted-foreground">{{ user.email }}</span>
                      </div>
                    </div>
                  </lk-dropdown-menu-label>
                  <lk-dropdown-menu-separator />
                  <lk-dropdown-menu-group>
                    <button type="button" lkDropdownMenuItem><lk-icon [icon]="SparklesIcon" class="size-4" /><span>Upgrade to Pro</span></button>
                  </lk-dropdown-menu-group>
                  <lk-dropdown-menu-separator />
                  <lk-dropdown-menu-group>
                    <button type="button" lkDropdownMenuItem><lk-icon [icon]="BadgeCheckIcon" class="size-4" /><span>Account</span></button>
                    <button type="button" lkDropdownMenuItem><lk-icon [icon]="CreditCardIcon" class="size-4" /><span>Billing</span></button>
                    <button type="button" lkDropdownMenuItem><lk-icon [icon]="BellIcon" class="size-4" /><span>Notifications</span></button>
                  </lk-dropdown-menu-group>
                  <lk-dropdown-menu-separator />
                  <button type="button" lkDropdownMenuItem><lk-icon [icon]="LogOutIcon" class="size-4" /><span>Log out</span></button>
                </lk-dropdown-menu-content>
              </ng-template>
            </li>
          </ul>
        </lk-sidebar-footer>
        <button lkSidebarRail aria-label="Toggle sidebar"></button>
      </lk-sidebar>

      <main lkSidebarInset>
        <header class="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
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
export class Sidebar07Component {
  protected readonly isMobile = injectIsMobile();

  protected readonly ChevronsIcon = LucideChevronsUpDown;
  protected readonly ChevronRightIcon = LucideChevronRight;
  protected readonly PlusIcon = LucidePlus;
  protected readonly MoreIcon = LucideEllipsis;
  protected readonly FolderIcon = LucideFolder;
  protected readonly ForwardIcon = LucideForward;
  protected readonly TrashIcon = LucideTrash;
  protected readonly SparklesIcon = LucideSparkles;
  protected readonly BadgeCheckIcon = LucideBadgeCheck;
  protected readonly CreditCardIcon = LucideCreditCard;
  protected readonly BellIcon = LucideBell;
  protected readonly LogOutIcon = LucideLogOut;

  protected readonly user = SIDEBAR_USER;
  protected readonly teams = [
    { name: 'Acme Inc', logo: LucideGalleryVerticalEnd, plan: 'Enterprise' },
    { name: 'Acme Corp.', logo: LucideAudioWaveform, plan: 'Startup' },
    { name: 'Evil Corp.', logo: LucideCommand, plan: 'Free' },
  ];
  protected readonly activeTeam = signal(this.teams[0]);

  protected readonly navMain = [
    {
      title: 'Playground',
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
      icon: LucideBot,
      isActive: false,
      items: [
        { title: 'Genesis', url: '#genesis' },
        { title: 'Explorer', url: '#explorer' },
        { title: 'Quantum', url: '#quantum' },
      ],
    },
    {
      title: 'Documentation',
      icon: LucideBookOpen,
      isActive: false,
      items: [
        { title: 'Introduction', url: '#intro' },
        { title: 'Get Started', url: '#start' },
        { title: 'Tutorials', url: '#tutorials' },
        { title: 'Changelog', url: '#changelog' },
      ],
    },
    {
      title: 'Settings',
      icon: LucideSettings2,
      isActive: false,
      items: [
        { title: 'General', url: '#general' },
        { title: 'Team', url: '#team' },
        { title: 'Billing', url: '#billing' },
        { title: 'Limits', url: '#limits' },
      ],
    },
  ];

  protected readonly projects = [
    { name: 'Design Engineering', url: '#design', icon: LucideFrame },
    { name: 'Sales & Marketing', url: '#sales', icon: LucideChartPie },
    { name: 'Travel', url: '#travel', icon: LucideMap },
  ];
}
