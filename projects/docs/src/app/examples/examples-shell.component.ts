import { Component, inject, viewChild } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import {
  BookOpen,
  Layers,
  LayoutTemplate,
  MessageCircle,
  MessageSquare,
  PlusCircle,
  Trash2,
} from 'lucide-angular';
import {
  LkAvatar,
  LkAvatarFallback,
  LkAvatarImage,
  LkIcon,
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
  LkSidebarProvider,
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
    LkIcon,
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
    LkSidebarProvider,
  ],
  template: `
    <lk-sidebar-provider
      class="min-h-[calc(100svh-var(--ng-doc-navbar-height,60px))] bg-sidebar text-foreground"
    >
      <lk-sidebar
        variant="inset"
        collapsible="offcanvas"
        ariaLabel="Examples and conversation history"
        class="inset-y-auto top-(--ng-doc-navbar-height,60px) h-[calc(100svh-var(--ng-doc-navbar-height,60px))]"
      >
        <lk-sidebar-header>
          <ul lkSidebarMenu>
            <li lkSidebarMenuItem>
              <a
                lkSidebarMenuButton
                routerLink="/examples/chat-ui"
                class="data-[slot=sidebar-menu-button]:p-1.5!"
              >
                <span
                  class="flex size-5 items-center justify-center rounded-sm bg-primary font-mono text-[11px] font-bold text-primary-foreground"
                >
                  lk
                </span>
                <span class="text-base font-semibold">Examples</span>
              </a>
            </li>
          </ul>
        </lk-sidebar-header>

        <lk-sidebar-content>
          <lk-sidebar-group>
            <lk-sidebar-group-content class="flex flex-col gap-2">
              <ul lkSidebarMenu>
                <li lkSidebarMenuItem>
                  <button
                    lkSidebarMenuButton
                    type="button"
                    class="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground"
                    (click)="onNewChat()"
                  >
                    <lk-icon [icon]="PlusCircleIcon" class="size-4" />
                    <span>New Chat</span>
                  </button>
                </li>
              </ul>
              <ul lkSidebarMenu>
                <li lkSidebarMenuItem>
                  <a
                    lkSidebarMenuButton
                    routerLink="/examples/chat-ui"
                    [isActive]="true"
                    (click)="closeMobileSidebar()"
                  >
                    <lk-icon [icon]="MessageSquareIcon" class="size-4" />
                    <span>Chat UI</span>
                  </a>
                </li>
              </ul>
            </lk-sidebar-group-content>
          </lk-sidebar-group>

          <lk-sidebar-group>
            <lk-sidebar-group-label>Conversations</lk-sidebar-group-label>
            <ul lkSidebarMenu>
              @for (thread of store.threads(); track thread.id) {
                <li lkSidebarMenuItem>
                  <button
                    lkSidebarMenuButton
                    type="button"
                    [isActive]="store.activeThreadId() === thread.id"
                    class="pr-8"
                    (click)="onSelectThread(thread.id)"
                  >
                    <lk-icon [icon]="MessageCircleIcon" class="size-4 opacity-70" />
                    <span class="truncate">{{ thread.title }}</span>
                  </button>
                  <button
                    lkSidebarMenuAction
                    showOnHover
                    type="button"
                    [attr.aria-label]="'Delete ' + thread.title"
                    (click)="onDeleteThread($event, thread.id)"
                  >
                    <lk-icon [icon]="Trash2Icon" class="size-3.5" />
                  </button>
                </li>
              }
            </ul>
          </lk-sidebar-group>

          <lk-sidebar-group class="mt-auto">
            <lk-sidebar-group-label>Resources</lk-sidebar-group-label>
            <lk-sidebar-group-content>
              <ul lkSidebarMenu>
                <li lkSidebarMenuItem>
                  <a lkSidebarMenuButton routerLink="/ai-chat-ui/conversation">
                    <lk-icon [icon]="BookOpenIcon" class="size-4" />
                    <span>AI Chat UI Docs</span>
                  </a>
                </li>
                <li lkSidebarMenuItem>
                  <a lkSidebarMenuButton routerLink="/components">
                    <lk-icon [icon]="LayersIcon" class="size-4" />
                    <span>Components</span>
                  </a>
                </li>
                <li lkSidebarMenuItem>
                  <a lkSidebarMenuButton routerLink="/blocks">
                    <lk-icon [icon]="LayoutTemplateIcon" class="size-4" />
                    <span>Blocks</span>
                  </a>
                </li>
              </ul>
            </lk-sidebar-group-content>
          </lk-sidebar-group>
        </lk-sidebar-content>

        <lk-sidebar-footer>
          <ul lkSidebarMenu>
            <li lkSidebarMenuItem>
              <a lkSidebarMenuButton size="lg" routerLink="/get-started/installation">
                <lk-avatar class="size-8 rounded-lg">
                  <img lkAvatarImage [src]="user.avatar" [alt]="user.name" />
                  <lk-avatar-fallback class="rounded-lg">LK</lk-avatar-fallback>
                </lk-avatar>
                <div class="grid flex-1 text-left text-sm leading-tight">
                  <span class="truncate font-medium">angular.lk</span>
                  <span class="truncate text-xs text-muted-foreground">AI Elements Showcase</span>
                </div>
              </a>
            </li>
          </ul>
        </lk-sidebar-footer>
      </lk-sidebar>

      <main
        lkSidebarInset
        class="h-[calc(100svh-var(--ng-doc-navbar-height,60px))] min-h-0 overflow-hidden md:h-[calc(100svh-var(--ng-doc-navbar-height,60px)-1rem)] md:border md:border-border/70"
      >
        <router-outlet />
      </main>
    </lk-sidebar-provider>
  `,
})
export class ExamplesShellComponent {
  protected readonly store = inject(ExamplesChatStore);
  private readonly sidebarProvider = viewChild(LkSidebarProvider);

  protected readonly PlusCircleIcon = PlusCircle;
  protected readonly MessageSquareIcon = MessageSquare;
  protected readonly MessageCircleIcon = MessageCircle;
  protected readonly Trash2Icon = Trash2;
  protected readonly BookOpenIcon = BookOpen;
  protected readonly LayersIcon = Layers;
  protected readonly LayoutTemplateIcon = LayoutTemplate;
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

  protected closeMobileSidebar(): void {
    this.sidebarProvider()?.sidebar.setOpenMobile(false);
  }
}
