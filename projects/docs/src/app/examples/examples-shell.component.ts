import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Component, inject, PLATFORM_ID, viewChild } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import {
  LucideBookOpen,
  LucideChevronRight,
  LucideChevronsUpDown,
  LucideCirclePlus,
  LucideDownload,
  LucideEllipsis,
  LucideLayers,
  LucideLayoutTemplate,
  LucideMessageCircle,
  LucideMessageSquare,
  LucidePlus,
  LucideSparkles,
  LucideTrash,
} from '@lucide/angular';
import {
  injectIsMobile,
  LkAvatar,
  LkAvatarFallback,
  LkAvatarImage,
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
  LkSidebar,
  LkSidebarContent,
  LkSidebarFooter,
  LkSidebarGroup,
  LkSidebarGroupAction,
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
  messagesToMarkdown,
} from 'lk';
import { SIDEBAR_USER } from '../docs/blocks/shared/sidebar-data';
import { ExamplesChatStore } from './chat-ui/chat-ui.store';

@Component({
  selector: 'app-examples-shell',
  imports: [
    RouterLink,
    RouterOutlet,
    LkAvatar,
    LkAvatarFallback,
    LkAvatarImage,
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
    LkSidebar,
    LkSidebarContent,
    LkSidebarFooter,
    LkSidebarGroup,
    LkSidebarGroupAction,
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
  ],
  host: {
    class: 'block w-full min-w-0',
  },
  template: `
    <lk-sidebar-provider
      class="h-[calc(100svh-var(--ng-doc-navbar-height,60px))] min-h-0 overflow-hidden bg-background text-foreground"
    >
      <!-- Sidebar 07 layout block: collapsible="icon" + LkSidebarRail -->
      <lk-sidebar
        collapsible="icon"
        ariaLabel="Examples and conversation history"
        class="inset-y-auto top-(--ng-doc-navbar-height,60px) h-[calc(100svh-var(--ng-doc-navbar-height,60px))]"
      >
        <lk-sidebar-header>
          <ul lkSidebarMenu>
            <li lkSidebarMenuItem>
              <button
                lkSidebarMenuButton
                size="lg"
                type="button"
                [lkDropdownMenuTrigger]="workspaceMenu"
                [side]="isMobile() ? 'bottom' : 'right'"
                align="start"
                [sideOffset]="4"
                class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
              >
                <div
                  class="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary font-mono text-xs font-bold text-sidebar-primary-foreground"
                >
                  lk
                </div>
                <div class="grid flex-1 text-left text-sm leading-tight">
                  <span class="truncate font-medium">angular.lk</span>
                  <span class="truncate text-xs text-muted-foreground">AI Chat Workspace</span>
                </div>
                <lk-icon [icon]="ChevronsIcon" class="ml-auto size-4" />
              </button>
              <ng-template #workspaceMenu>
                <lk-dropdown-menu-content class="min-w-56 rounded-lg">
                  <lk-dropdown-menu-label class="text-xs text-muted-foreground">
                    Examples
                  </lk-dropdown-menu-label>
                  <a
                    lkDropdownMenuItem
                    routerLink="/examples/chat-ui"
                    class="gap-2 p-2"
                    (click)="closeMobileSidebar()"
                  >
                    <div class="flex size-6 items-center justify-center rounded-md border">
                      <lk-icon [icon]="MessageSquareIcon" class="size-3.5 shrink-0" />
                    </div>
                    <span>Chat UI</span>
                    <span lkDropdownMenuShortcut>⌘1</span>
                  </a>
                  <lk-dropdown-menu-separator />
                  <button
                    type="button"
                    lkDropdownMenuItem
                    class="gap-2 p-2"
                    (click)="onNewChat()"
                  >
                    <div
                      class="flex size-6 items-center justify-center rounded-md border bg-transparent"
                    >
                      <lk-icon [icon]="PlusIcon" class="size-4" />
                    </div>
                    <span class="font-medium text-muted-foreground">New conversation</span>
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
              <li lkSidebarMenuItem>
                <button
                  lkSidebarMenuButton
                  type="button"
                  tooltip="New Chat"
                  class="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground"
                  (click)="onNewChat()"
                >
                  <lk-icon [icon]="PlusCircleIcon" class="size-4" />
                  <span>New Chat</span>
                </button>
              </li>

              <li lkSidebarMenuItem lkCollapsible [open]="true" class="group/collapsible">
                <button lkSidebarMenuButton lkCollapsibleTrigger type="button" tooltip="Examples">
                  <lk-icon [icon]="SparklesIcon" class="size-4" />
                  <span>Examples</span>
                  <lk-icon
                    [icon]="ChevronRightIcon"
                    class="ml-auto size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90"
                  />
                </button>
                <lk-collapsible-content>
                  <ul lkSidebarMenuSub>
                    <li lkSidebarMenuSubItem>
                      <a
                        lkSidebarMenuSubButton
                        routerLink="/examples/chat-ui"
                        [isActive]="true"
                        (click)="closeMobileSidebar()"
                      >
                        <span>Chat UI</span>
                      </a>
                    </li>
                  </ul>
                </lk-collapsible-content>
              </li>

              <li lkSidebarMenuItem lkCollapsible [open]="false" class="group/collapsible">
                <button
                  lkSidebarMenuButton
                  lkCollapsibleTrigger
                  type="button"
                  tooltip="Documentation"
                >
                  <lk-icon [icon]="BookOpenIcon" class="size-4" />
                  <span>Documentation</span>
                  <lk-icon
                    [icon]="ChevronRightIcon"
                    class="ml-auto size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90"
                  />
                </button>
                <lk-collapsible-content>
                  <ul lkSidebarMenuSub>
                    <li lkSidebarMenuSubItem>
                      <a lkSidebarMenuSubButton routerLink="/ai-chat-ui/conversation">
                        <span>AI Chat UI</span>
                      </a>
                    </li>
                    <li lkSidebarMenuSubItem>
                      <a lkSidebarMenuSubButton routerLink="/components">
                        <span>Components</span>
                      </a>
                    </li>
                    <li lkSidebarMenuSubItem>
                      <a lkSidebarMenuSubButton routerLink="/blocks">
                        <span>Blocks</span>
                      </a>
                    </li>
                  </ul>
                </lk-collapsible-content>
              </li>
            </ul>
          </lk-sidebar-group>

          <lk-sidebar-group class="group-data-[collapsible=icon]:hidden">
            <lk-sidebar-group-label>Conversations</lk-sidebar-group-label>
            <button
              lkSidebarGroupAction
              type="button"
              aria-label="New conversation"
              title="New conversation"
              (click)="onNewChat()"
            >
              <lk-icon [icon]="PlusIcon" class="size-4" />
              <span class="sr-only">New conversation</span>
            </button>
            <ul lkSidebarMenu>
              @for (thread of store.threads(); track thread.id) {
                <li lkSidebarMenuItem>
                  <button
                    lkSidebarMenuButton
                    type="button"
                    [isActive]="store.activeThreadId() === thread.id"
                    (click)="onSelectThread(thread.id)"
                  >
                    <lk-icon [icon]="MessageCircleIcon" class="size-4 opacity-70" />
                    <span class="truncate">{{ thread.title }}</span>
                  </button>
                  <button
                    lkSidebarMenuAction
                    [showOnHover]="true"
                    type="button"
                    [lkDropdownMenuTrigger]="threadMenu"
                    [side]="isMobile() ? 'bottom' : 'right'"
                    [align]="isMobile() ? 'end' : 'start'"
                    aria-label="Conversation options"
                  >
                    <lk-icon [icon]="MoreIcon" class="size-4" />
                    <span class="sr-only">Conversation options</span>
                  </button>
                  <ng-template #threadMenu>
                    <lk-dropdown-menu-content class="w-44 rounded-lg">
                      <button
                        type="button"
                        lkDropdownMenuItem
                        (click)="onSelectThread(thread.id)"
                      >
                        <lk-icon [icon]="MessageSquareIcon" class="size-4 text-muted-foreground" />
                        <span>Open Chat</span>
                      </button>
                      <button
                        type="button"
                        lkDropdownMenuItem
                        [disabled]="thread.messages.length === 0"
                        (click)="exportThread(thread.id)"
                      >
                        <lk-icon [icon]="DownloadIcon" class="size-4 text-muted-foreground" />
                        <span>Export Markdown</span>
                      </button>
                      <lk-dropdown-menu-separator />
                      <button
                        type="button"
                        lkDropdownMenuItem
                        variant="destructive"
                        (click)="onDeleteThread($event, thread.id)"
                      >
                        <lk-icon [icon]="Trash2Icon" class="size-4" />
                        <span>Delete Chat</span>
                      </button>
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
                  <lk-avatar-fallback class="rounded-lg">LK</lk-avatar-fallback>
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
                        <lk-avatar-fallback class="rounded-lg">LK</lk-avatar-fallback>
                      </lk-avatar>
                      <div class="grid flex-1 text-left text-sm leading-tight">
                        <span class="truncate font-medium">{{ user.name }}</span>
                        <span class="truncate text-xs text-muted-foreground">{{ user.email }}</span>
                      </div>
                    </div>
                  </lk-dropdown-menu-label>
                  <lk-dropdown-menu-separator />
                  <lk-dropdown-menu-group>
                    <a lkDropdownMenuItem routerLink="/ai-chat-ui/conversation">
                      <lk-icon [icon]="BookOpenIcon" class="size-4" />
                      <span>AI Chat UI Docs</span>
                    </a>
                    <a lkDropdownMenuItem routerLink="/components">
                      <lk-icon [icon]="LayersIcon" class="size-4" />
                      <span>Components</span>
                    </a>
                    <a lkDropdownMenuItem routerLink="/blocks">
                      <lk-icon [icon]="LayoutTemplateIcon" class="size-4" />
                      <span>Blocks</span>
                    </a>
                  </lk-dropdown-menu-group>
                </lk-dropdown-menu-content>
              </ng-template>
            </li>
          </ul>
        </lk-sidebar-footer>
        <button lkSidebarRail aria-label="Toggle sidebar"></button>
      </lk-sidebar>

      <main
        lkSidebarInset
        class="h-full min-h-0 min-w-0 overflow-hidden"
      >
        <router-outlet />
      </main>
    </lk-sidebar-provider>
  `,
})
export class ExamplesShellComponent {
  protected readonly store = inject(ExamplesChatStore);
  protected readonly isMobile = injectIsMobile();
  private readonly doc = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly sidebarProvider = viewChild(LkSidebarProvider);

  protected readonly ChevronsIcon = LucideChevronsUpDown;
  protected readonly ChevronRightIcon = LucideChevronRight;
  protected readonly PlusIcon = LucidePlus;
  protected readonly PlusCircleIcon = LucideCirclePlus;
  protected readonly MoreIcon = LucideEllipsis;
  protected readonly MessageSquareIcon = LucideMessageSquare;
  protected readonly MessageCircleIcon = LucideMessageCircle;
  protected readonly Trash2Icon = LucideTrash;
  protected readonly BookOpenIcon = LucideBookOpen;
  protected readonly LayersIcon = LucideLayers;
  protected readonly LayoutTemplateIcon = LucideLayoutTemplate;
  protected readonly SparklesIcon = LucideSparkles;
  protected readonly DownloadIcon = LucideDownload;
  protected readonly user = SIDEBAR_USER;

  protected onNewChat(): void {
    this.store.createNewChat();
    this.closeMobileSidebar();
  }

  protected onSelectThread(threadId: string): void {
    this.store.selectThread(threadId);
    this.closeMobileSidebar();
  }

  protected onDeleteThread(event: Event, threadId: string): void {
    event.stopPropagation();
    this.store.deleteThread(threadId);
  }

  protected exportThread(threadId: string): void {
    const thread = this.store.threads().find((t) => t.id === threadId);
    if (!thread || !this.isBrowser) return;
    const exportable = thread.messages.map((msg) => {
      if (msg.role === 'user') {
        return { role: 'user' as const, content: msg.content ?? '' };
      }
      const branches = msg.branches ?? [];
      const active = branches[msg.activeBranchIndex ?? 0] ?? branches[0];
      return { role: 'assistant' as const, content: active?.content ?? msg.content ?? '' };
    });
    const markdown = messagesToMarkdown(exportable);
    if (!markdown) return;
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = this.doc.createElement('a');
    link.href = url;
    link.download = `${thread.id}-transcript.md`;
    link.click();
    URL.revokeObjectURL(url);
  }

  protected closeMobileSidebar(): void {
    this.sidebarProvider()?.sidebar.setOpenMobile(false);
  }
}
