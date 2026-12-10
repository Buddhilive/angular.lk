import { Component, signal } from '@angular/core';
import {
  LucideBell,
  LucideCheck,
  LucideGlobe,
  LucideHouse,
  LucideKeyboard,
  LucideLink,
  LucideLock,
  LucideMenu,
  LucideMessageCircle,
  LucidePaintbrush,
  LucideSettings,
  LucideVideo,
} from '@lucide/angular';
import {
  LkBreadcrumb,
  LkBreadcrumbItem,
  LkBreadcrumbLink,
  LkBreadcrumbList,
  LkBreadcrumbPage,
  LkBreadcrumbSeparator,
  LkButton,
  LkDialog,
  LkDialogContent,
  LkDialogDescription,
  LkDialogTitle,
  LkDialogTrigger,
  LkIcon,
  LkSidebar,
  LkSidebarContent,
  LkSidebarGroup,
  LkSidebarGroupContent,
  LkSidebarMenu,
  LkSidebarMenuButton,
  LkSidebarMenuItem,
  LkSidebarProvider,
} from 'lk';

@Component({
  selector: 'app-sidebar-13',
  imports: [
    LkBreadcrumb,
    LkBreadcrumbItem,
    LkBreadcrumbList,
    LkBreadcrumbLink,
    LkBreadcrumbPage,
    LkBreadcrumbSeparator,
    LkButton,
    LkDialog,
    LkDialogContent,
    LkDialogDescription,
    LkDialogTitle,
    LkDialogTrigger,
    LkIcon,
    LkSidebar,
    LkSidebarContent,
    LkSidebarGroup,
    LkSidebarGroupContent,
    LkSidebarMenu,
    LkSidebarMenuButton,
    LkSidebarMenuItem,
    LkSidebarProvider,
  ],
  template: `
    <main class="flex min-h-svh items-center justify-center bg-background p-6">
      <lk-dialog [(open)]="open">
        <button lkButton type="button" lkDialogTrigger>Open Settings</button>
        <lk-dialog-content class="overflow-hidden p-0 md:max-h-[500px] md:max-w-[700px] lg:max-w-[800px]">
          <lk-dialog-title class="sr-only">Settings</lk-dialog-title>
          <lk-dialog-description class="sr-only">Customize your settings here.</lk-dialog-description>
          <lk-sidebar-provider class="items-start">
            <lk-sidebar collapsible="none" class="hidden md:flex">
              <lk-sidebar-content>
                <lk-sidebar-group>
                  <lk-sidebar-group-content>
                    <ul lkSidebarMenu>
                      @for (item of nav; track item.name) {
                        <li lkSidebarMenuItem>
                          <button
                            lkSidebarMenuButton
                            type="button"
                            [isActive]="activeSection() === item.name"
                            (click)="activeSection.set(item.name)"
                          >
                            <lk-icon [icon]="item.icon" class="size-4" />
                            <span>{{ item.name }}</span>
                          </button>
                        </li>
                      }
                    </ul>
                  </lk-sidebar-group-content>
                </lk-sidebar-group>
              </lk-sidebar-content>
            </lk-sidebar>
            <div class="flex h-[480px] flex-1 flex-col overflow-hidden">
              <header class="flex h-16 shrink-0 items-center gap-2 px-4">
                <lk-breadcrumb>
                  <ol lkBreadcrumbList>
                    <li lkBreadcrumbItem class="hidden md:block">
                      <a lkBreadcrumbLink href="#settings" (click)="$event.preventDefault()">Settings</a>
                    </li>
                    <li lkBreadcrumbSeparator class="hidden md:block"></li>
                    <li lkBreadcrumbItem><span lkBreadcrumbPage>{{ activeSection() }}</span></li>
                  </ol>
                </lk-breadcrumb>
              </header>
              <div class="flex flex-1 flex-col gap-4 overflow-y-auto p-4 pt-0">
                @for (row of [1, 2, 3, 4, 5, 6]; track row) {
                  <div class="aspect-video max-w-3xl rounded-xl bg-muted/50"></div>
                }
              </div>
            </div>
          </lk-sidebar-provider>
        </lk-dialog-content>
      </lk-dialog>
    </main>
  `,
})
export class Sidebar13Component {
  protected readonly open = signal(true);
  protected readonly activeSection = signal('Messages & media');

  protected readonly nav = [
    { name: 'Notifications', icon: LucideBell },
    { name: 'Navigation', icon: LucideMenu },
    { name: 'Home', icon: LucideHouse },
    { name: 'Appearance', icon: LucidePaintbrush },
    { name: 'Messages & media', icon: LucideMessageCircle },
    { name: 'Language & region', icon: LucideGlobe },
    { name: 'Accessibility', icon: LucideKeyboard },
    { name: 'Mark as read', icon: LucideCheck },
    { name: 'Audio & video', icon: LucideVideo },
    { name: 'Connected accounts', icon: LucideLink },
    { name: 'Privacy & visibility', icon: LucideLock },
    { name: 'Advanced', icon: LucideSettings },
  ];
}
