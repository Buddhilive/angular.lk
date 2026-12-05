import { Component, signal } from '@angular/core';
import {
  AudioWaveform,
  BookOpen,
  Bot,
  ChevronRight,
  ChevronsUpDown,
  Command,
  Folder,
  Forward,
  Frame,
  GalleryVerticalEnd,
  LogOut,
  Map,
  MoreHorizontal,
  PieChart,
  Plus,
  Settings2,
  Sparkles,
  SquareTerminal,
  Trash2,
} from 'lucide-angular';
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
  LkDropdownMenuGroup,
  LkDropdownMenuItem,
  LkDropdownMenuLabel,
  LkDropdownMenuSeparator,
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
              <button lkSidebarMenuButton size="lg" type="button" [lkDropdownMenuTrigger]="teamMenu">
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
                  @for (team of teams; track team.name) {
                    <button type="button" lkDropdownMenuItem (click)="activeTeam.set(team)">
                      <lk-icon [icon]="team.logo" class="size-4" />
                      <span>{{ team.name }}</span>
                    </button>
                  }
                  <lk-dropdown-menu-separator />
                  <button type="button" lkDropdownMenuItem>
                    <lk-icon [icon]="PlusIcon" class="size-4" />
                    <span>Add team</span>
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
                <lk-collapsible [open]="item.isActive" class="group/collapsible">
                  <li lkSidebarMenuItem>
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
                  <button lkSidebarMenuAction type="button" [lkDropdownMenuTrigger]="projMenu" aria-label="Project actions">
                    <lk-icon [icon]="MoreIcon" class="size-4" />
                  </button>
                  <ng-template #projMenu>
                    <lk-dropdown-menu-content class="w-48 rounded-lg">
                      <button type="button" lkDropdownMenuItem><lk-icon [icon]="FolderIcon" class="size-4" /><span>View Project</span></button>
                      <button type="button" lkDropdownMenuItem><lk-icon [icon]="ForwardIcon" class="size-4" /><span>Share Project</span></button>
                      <lk-dropdown-menu-separator />
                      <button type="button" lkDropdownMenuItem variant="destructive"><lk-icon [icon]="TrashIcon" class="size-4" /><span>Delete Project</span></button>
                    </lk-dropdown-menu-content>
                  </ng-template>
                </li>
              }
            </ul>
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
                  <lk-dropdown-menu-group>
                    <button type="button" lkDropdownMenuItem><lk-icon [icon]="SparklesIcon" class="size-4" /><span>Upgrade to Pro</span></button>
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
  protected readonly ChevronsIcon = ChevronsUpDown;
  protected readonly ChevronRightIcon = ChevronRight;
  protected readonly PlusIcon = Plus;
  protected readonly MoreIcon = MoreHorizontal;
  protected readonly FolderIcon = Folder;
  protected readonly ForwardIcon = Forward;
  protected readonly TrashIcon = Trash2;
  protected readonly SparklesIcon = Sparkles;
  protected readonly LogOutIcon = LogOut;

  protected readonly user = SIDEBAR_USER;
  protected readonly teams = [
    { name: 'Acme Inc', logo: GalleryVerticalEnd, plan: 'Enterprise' },
    { name: 'Acme Corp.', logo: AudioWaveform, plan: 'Startup' },
    { name: 'Evil Corp.', logo: Command, plan: 'Free' },
  ];
  protected readonly activeTeam = signal(this.teams[0]);

  protected readonly navMain = [
    {
      title: 'Playground',
      icon: SquareTerminal,
      isActive: true,
      items: [
        { title: 'History', url: '#history' },
        { title: 'Starred', url: '#starred' },
        { title: 'Settings', url: '#settings' },
      ],
    },
    {
      title: 'Models',
      icon: Bot,
      isActive: false,
      items: [
        { title: 'Genesis', url: '#genesis' },
        { title: 'Explorer', url: '#explorer' },
        { title: 'Quantum', url: '#quantum' },
      ],
    },
    {
      title: 'Documentation',
      icon: BookOpen,
      isActive: false,
      items: [
        { title: 'Introduction', url: '#intro' },
        { title: 'Get Started', url: '#start' },
        { title: 'Tutorials', url: '#tutorials' },
      ],
    },
    {
      title: 'Settings',
      icon: Settings2,
      isActive: false,
      items: [
        { title: 'General', url: '#general' },
        { title: 'Team', url: '#team' },
        { title: 'Billing', url: '#billing' },
      ],
    },
  ];

  protected readonly projects = [
    { name: 'Design Engineering', url: '#design', icon: Frame },
    { name: 'Sales & Marketing', url: '#sales', icon: PieChart },
    { name: 'Travel', url: '#travel', icon: Map },
  ];
}
