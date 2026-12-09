import { Component, computed, signal } from '@angular/core';
import {
  LucideArchiveX,
  LucideCommand,
  LucideFile,
  LucideInbox,
  LucideSend,
  LucideTrash,
} from '@lucide/angular';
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
  LkIcon,
  LkLabel,
  LkSeparator,
  LkSidebar,
  LkSidebarContent,
  LkSidebarFooter,
  LkSidebarGroup,
  LkSidebarGroupContent,
  LkSidebarHeader,
  LkSidebarInput,
  LkSidebarInset,
  LkSidebarMenu,
  LkSidebarMenuButton,
  LkSidebarMenuItem,
  LkSidebarProvider,
  LkSidebarTrigger,
  LkSwitch,
} from 'lk';
import { SIDEBAR_USER } from '../shared/sidebar-data';

@Component({
  selector: 'app-sidebar-09',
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
    LkIcon,
    LkLabel,
    LkSeparator,
    LkSidebar,
    LkSidebarContent,
    LkSidebarFooter,
    LkSidebarGroup,
    LkSidebarGroupContent,
    LkSidebarHeader,
    LkSidebarInput,
    LkSidebarInset,
    LkSidebarMenu,
    LkSidebarMenuButton,
    LkSidebarMenuItem,
    LkSidebarProvider,
    LkSidebarTrigger,
    LkSwitch,
  ],
  template: `
    <lk-sidebar-provider style="--sidebar-width: 350px">
      <lk-sidebar collapsible="icon" class="overflow-hidden *:data-[sidebar=sidebar]:flex-row">
        <lk-sidebar collapsible="none" class="w-[calc(var(--sidebar-width-icon)+1px)]! border-r">
          <lk-sidebar-header>
            <ul lkSidebarMenu>
              <li lkSidebarMenuItem>
                <a lkSidebarMenuButton size="lg" href="#acme" (click)="$event.preventDefault()" class="md:h-8 md:p-0">
                  <div class="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                    <lk-icon [icon]="CommandIcon" class="size-4" />
                  </div>
                  <div class="grid flex-1 text-left text-sm leading-tight">
                    <span class="truncate font-medium">Acme Inc</span>
                    <span class="truncate text-xs">Enterprise</span>
                  </div>
                </a>
              </li>
            </ul>
          </lk-sidebar-header>
          <lk-sidebar-content>
            <lk-sidebar-group>
              <lk-sidebar-group-content class="px-1.5 md:px-0">
                <ul lkSidebarMenu>
                  @for (item of navItems; track item.title) {
                    <li lkSidebarMenuItem>
                      <button
                        lkSidebarMenuButton
                        type="button"
                        [tooltip]="item.title"
                        [isActive]="activeFolder() === item.title"
                        (click)="activeFolder.set(item.title)"
                        class="px-2.5 md:px-2"
                      >
                        <lk-icon [icon]="item.icon" class="size-4" />
                        <span>{{ item.title }}</span>
                      </button>
                    </li>
                  }
                </ul>
              </lk-sidebar-group-content>
            </lk-sidebar-group>
          </lk-sidebar-content>
          <lk-sidebar-footer>
            <lk-avatar class="size-8 rounded-lg">
              <img lkAvatarImage [src]="user.avatar" [alt]="user.name" />
              <lk-avatar-fallback class="rounded-lg">CN</lk-avatar-fallback>
            </lk-avatar>
          </lk-sidebar-footer>
        </lk-sidebar>

        <lk-sidebar collapsible="none" class="hidden flex-1 md:flex">
          <lk-sidebar-header class="gap-3.5 border-b p-4">
            <div class="flex w-full items-center justify-between">
              <div class="text-base font-medium text-foreground">{{ activeFolder() }}</div>
              <label lkLabel class="flex items-center gap-2 text-sm">
                <span>Unreads</span>
                <lk-switch [(checked)]="unreadsOnly" />
              </label>
            </div>
            <input
              lkSidebarInput
              placeholder="Type to search..."
              aria-label="Search messages"
              [value]="query()"
              (input)="query.set($any($event.target).value)"
            />
          </lk-sidebar-header>
          <lk-sidebar-content>
            <lk-sidebar-group class="px-0">
              <lk-sidebar-group-content>
                @for (mail of visibleMails(); track mail.email) {
                  <a
                    href="#mail"
                    (click)="$event.preventDefault()"
                    class="flex flex-col items-start gap-2 border-b p-4 text-sm leading-tight whitespace-nowrap last:border-b-0 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  >
                    <div class="flex w-full items-center gap-2">
                      <span>{{ mail.name }}</span>
                      <span class="ml-auto text-xs text-muted-foreground">{{ mail.date }}</span>
                    </div>
                    <span class="font-medium">{{ mail.subject }}</span>
                    <span class="line-clamp-2 w-[260px] text-xs whitespace-break-spaces text-muted-foreground">
                      {{ mail.teaser }}
                    </span>
                  </a>
                }
              </lk-sidebar-group-content>
            </lk-sidebar-group>
          </lk-sidebar-content>
        </lk-sidebar>
      </lk-sidebar>

      <main lkSidebarInset>
        <header class="sticky top-0 flex shrink-0 items-center gap-2 border-b bg-background p-4">
          <lk-sidebar-trigger class="-ml-1" />
          <lk-separator orientation="vertical" class="mr-2 h-4" />
          <lk-breadcrumb>
            <ol lkBreadcrumbList>
              <li lkBreadcrumbItem class="hidden md:block">
                <a lkBreadcrumbLink href="#inbox" (click)="$event.preventDefault()">All Inboxes</a>
              </li>
              <li lkBreadcrumbSeparator class="hidden md:block"></li>
              <li lkBreadcrumbItem><span lkBreadcrumbPage>{{ activeFolder() }}</span></li>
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
export class Sidebar09Component {
  protected readonly CommandIcon = LucideCommand;
  protected readonly user = SIDEBAR_USER;
  protected readonly activeFolder = signal('Inbox');
  protected readonly unreadsOnly = signal(false);
  protected readonly query = signal('');

  protected readonly navItems = [
    { title: 'Inbox', icon: LucideInbox },
    { title: 'Drafts', icon: LucideFile },
    { title: 'Sent', icon: LucideSend },
    { title: 'Junk', icon: LucideArchiveX },
    { title: 'Trash', icon: LucideTrash },
  ];

  protected readonly mails = [
    { name: 'William Smith', email: 'williamsmith@example.com', subject: 'Meeting Tomorrow', date: '09:34 AM', unread: true, teaser: 'Hi team, just a reminder about our meeting tomorrow at 10 AM.' },
    { name: 'Alice Smith', email: 'alicesmith@example.com', subject: 'Re: Project Update', date: 'Yesterday', unread: false, teaser: 'Thanks for the update. The progress looks great so far.' },
    { name: 'Bob Johnson', email: 'bobjohnson@example.com', subject: 'Weekend Plans', date: '2 days ago', unread: true, teaser: 'Any plans for the weekend? Thinking of going hiking.' },
    { name: 'Emily Davis', email: 'emilydavis@example.com', subject: 'Question about Budget', date: '2 days ago', unread: false, teaser: 'I reviewed the budget numbers and have a few quick questions.' },
  ];

  protected readonly visibleMails = computed(() => {
    const q = this.query().trim().toLowerCase();
    return this.mails.filter((m) => {
      if (this.unreadsOnly() && !m.unread) return false;
      if (!q) return true;
      return m.name.toLowerCase().includes(q) || m.subject.toLowerCase().includes(q);
    });
  });
}
