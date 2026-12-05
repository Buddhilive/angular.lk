import { Component } from '@angular/core';
import {
  LkBreadcrumb,
  LkBreadcrumbItem,
  LkBreadcrumbLink,
  LkBreadcrumbList,
  LkBreadcrumbPage,
  LkBreadcrumbSeparator,
  LkSidebar,
  LkSidebarContent,
  LkSidebarGroup,
  LkSidebarGroupContent,
  LkSidebarGroupLabel,
  LkSidebarInset,
  LkSidebarMenu,
  LkSidebarMenuButton,
  LkSidebarMenuItem,
  LkSidebarMenuSub,
  LkSidebarMenuSubButton,
  LkSidebarMenuSubItem,
  LkSidebarProvider,
  LkSidebarRail,
  LkSidebarTrigger,
} from 'lk';
import { SIDEBAR_DOCS_NAV } from '../shared/sidebar-data';

@Component({
  selector: 'app-sidebar-14',
  imports: [
    LkBreadcrumb,
    LkBreadcrumbItem,
    LkBreadcrumbLink,
    LkBreadcrumbList,
    LkBreadcrumbPage,
    LkBreadcrumbSeparator,
    LkSidebar,
    LkSidebarContent,
    LkSidebarGroup,
    LkSidebarGroupContent,
    LkSidebarGroupLabel,
    LkSidebarInset,
    LkSidebarMenu,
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
      <main lkSidebarInset>
        <header class="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <lk-breadcrumb>
            <ol lkBreadcrumbList>
              <li lkBreadcrumbItem class="hidden md:block">
                <a lkBreadcrumbLink href="#docs" (click)="$event.preventDefault()">
                  Building Your Application
                </a>
              </li>
              <li lkBreadcrumbSeparator class="hidden md:block"></li>
              <li lkBreadcrumbItem><span lkBreadcrumbPage>Data Fetching</span></li>
            </ol>
          </lk-breadcrumb>
          <lk-sidebar-trigger class="-mr-1 ml-auto rotate-180" />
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
      <lk-sidebar side="right">
        <lk-sidebar-content>
          <lk-sidebar-group>
            <lk-sidebar-group-label>Table of Contents</lk-sidebar-group-label>
            <lk-sidebar-group-content>
              <ul lkSidebarMenu>
                @for (group of navGroups; track group.title) {
                  <li lkSidebarMenuItem>
                    <a lkSidebarMenuButton [href]="group.url" (click)="$event.preventDefault()" class="font-medium">
                      {{ group.title }}
                    </a>
                    @if (group.items.length) {
                      <ul lkSidebarMenuSub>
                        @for (item of group.items; track item.title) {
                          <li lkSidebarMenuSubItem>
                            <a lkSidebarMenuSubButton [href]="item.url" [isActive]="!!item.isActive" (click)="$event.preventDefault()">
                              {{ item.title }}
                            </a>
                          </li>
                        }
                      </ul>
                    }
                  </li>
                }
              </ul>
            </lk-sidebar-group-content>
          </lk-sidebar-group>
        </lk-sidebar-content>
        <button lkSidebarRail aria-label="Toggle right sidebar"></button>
      </lk-sidebar>
    </lk-sidebar-provider>
  `,
})
export class Sidebar14Component {
  protected readonly navGroups = SIDEBAR_DOCS_NAV;
}
