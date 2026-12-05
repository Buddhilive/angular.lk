import { Component } from '@angular/core';
import { Home, Inbox, LucideAngularModule, Settings } from 'lucide-angular';
import {
  LkSidebar,
  LkSidebarContent,
  LkSidebarGroup,
  LkSidebarGroupContent,
  LkSidebarGroupLabel,
  LkSidebarInset,
  LkSidebarMenu,
  LkSidebarMenuButton,
  LkSidebarMenuItem,
  LkSidebarProvider,
  LkSidebarRail,
  LkSidebarTrigger,
} from 'lk';

@Component({
  selector: 'app-sidebar-demo',
  imports: [
    LkSidebarProvider,
    LkSidebar,
    LkSidebarContent,
    LkSidebarGroup,
    LkSidebarGroupLabel,
    LkSidebarGroupContent,
    LkSidebarMenu,
    LkSidebarMenuItem,
    LkSidebarMenuButton,
    LkSidebarTrigger,
    LkSidebarRail,
    LkSidebarInset,
    LucideAngularModule,
  ],
  template: `
    <div class="relative h-[320px] overflow-hidden rounded-lg border">
      <lk-sidebar-provider class="min-h-full" persistence="none">
        <lk-sidebar collapsible="icon">
          <lk-sidebar-content>
            <lk-sidebar-group>
              <lk-sidebar-group-label>Application</lk-sidebar-group-label>
              <lk-sidebar-group-content>
                <ul lkSidebarMenu>
                  @for (item of items; track item.title) {
                    <li lkSidebarMenuItem>
                      <a lkSidebarMenuButton [isActive]="item.active" [tooltip]="item.title">
                        <lucide-icon [img]="item.icon" class="size-4" />
                        <span>{{ item.title }}</span>
                      </a>
                    </li>
                  }
                </ul>
              </lk-sidebar-group-content>
            </lk-sidebar-group>
          </lk-sidebar-content>
          <button lkSidebarRail></button>
        </lk-sidebar>
        <main lkSidebarInset class="p-4">
          <div class="flex items-center gap-2">
            <lk-sidebar-trigger />
            <span class="text-sm font-medium">Main Content</span>
          </div>
        </main>
      </lk-sidebar-provider>
    </div>
  `,
})
export class SidebarDemoComponent {
  readonly items = [
    { title: 'Home', icon: Home, active: true },
    { title: 'Inbox', icon: Inbox, active: false },
    { title: 'Settings', icon: Settings, active: false },
  ];
}
