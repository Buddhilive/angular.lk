import { Component, signal } from '@angular/core';
import { LucideChevronRight, LucideFile, LucideFolder } from '@lucide/angular';
import {
  LkBreadcrumb,
  LkBreadcrumbItem,
  LkBreadcrumbLink,
  LkBreadcrumbList,
  LkBreadcrumbPage,
  LkBreadcrumbSeparator,
  LkCollapsible,
  LkCollapsibleContent,
  LkCollapsibleTrigger,
  LkIcon,
  LkSeparator,
  LkSidebar,
  LkSidebarContent,
  LkSidebarGroup,
  LkSidebarGroupContent,
  LkSidebarGroupLabel,
  LkSidebarInset,
  LkSidebarMenu,
  LkSidebarMenuBadge,
  LkSidebarMenuButton,
  LkSidebarMenuItem,
  LkSidebarMenuSub,
  LkSidebarProvider,
  LkSidebarRail,
  LkSidebarTrigger,
} from 'lk';

interface TreeNode {
  name: string;
  children?: TreeNode[];
}

@Component({
  selector: 'app-sidebar-11',
  imports: [
    LkBreadcrumb,
    LkBreadcrumbItem,
    LkBreadcrumbLink,
    LkBreadcrumbList,
    LkBreadcrumbPage,
    LkBreadcrumbSeparator,
    LkCollapsible,
    LkCollapsibleContent,
    LkCollapsibleTrigger,
    LkIcon,
    LkSeparator,
    LkSidebar,
    LkSidebarContent,
    LkSidebarGroup,
    LkSidebarGroupContent,
    LkSidebarGroupLabel,
    LkSidebarInset,
    LkSidebarMenu,
    LkSidebarMenuBadge,
    LkSidebarMenuButton,
    LkSidebarMenuItem,
    LkSidebarMenuSub,
    LkSidebarProvider,
    LkSidebarRail,
    LkSidebarTrigger,
  ],
  template: `
    <lk-sidebar-provider>
      <lk-sidebar>
        <lk-sidebar-content>
          <lk-sidebar-group>
            <lk-sidebar-group-label>Changes</lk-sidebar-group-label>
            <lk-sidebar-group-content>
              <ul lkSidebarMenu>
                @for (change of changes; track change.file) {
                  <li lkSidebarMenuItem>
                    <button lkSidebarMenuButton type="button" (click)="activeFile.set(change.file)">
                      <lk-icon [icon]="FileIcon" class="size-4" />
                      <span>{{ change.file }}</span>
                    </button>
                    <lk-sidebar-menu-badge>{{ change.state }}</lk-sidebar-menu-badge>
                  </li>
                }
              </ul>
            </lk-sidebar-group-content>
          </lk-sidebar-group>

          <lk-sidebar-group>
            <lk-sidebar-group-label>Files</lk-sidebar-group-label>
            <lk-sidebar-group-content>
              <ul lkSidebarMenu>
                @for (node of tree; track node.name) {
                  @if (node.children?.length) {
                    <li lkSidebarMenuItem>
                      <lk-collapsible [open]="node.name === 'app' || node.name === 'components'" class="group/collapsible">
                        <button lkSidebarMenuButton lkCollapsibleTrigger type="button">
                          <lk-icon [icon]="ChevronRightIcon" class="size-4 transition-transform group-data-[state=open]/collapsible:rotate-90" />
                          <lk-icon [icon]="FolderIcon" class="size-4" />
                          <span>{{ node.name }}</span>
                        </button>
                        <lk-collapsible-content>
                          <ul lkSidebarMenuSub>
                            @for (child of node.children; track child.name) {
                              <li lkSidebarMenuItem>
                                <button
                                  lkSidebarMenuButton
                                  type="button"
                                  [isActive]="activeFile() === child.name"
                                  (click)="activeFile.set(child.name)"
                                >
                                  <lk-icon [icon]="FileIcon" class="size-4" />
                                  <span>{{ child.name }}</span>
                                </button>
                              </li>
                            }
                          </ul>
                        </lk-collapsible-content>
                      </lk-collapsible>
                    </li>
                  } @else {
                    <li lkSidebarMenuItem>
                      <button
                        lkSidebarMenuButton
                        type="button"
                        [isActive]="activeFile() === node.name"
                        (click)="activeFile.set(node.name)"
                      >
                        <lk-icon [icon]="FileIcon" class="size-4" />
                        <span>{{ node.name }}</span>
                      </button>
                    </li>
                  }
                }
              </ul>
            </lk-sidebar-group-content>
          </lk-sidebar-group>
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
                <a lkBreadcrumbLink href="#components" (click)="$event.preventDefault()">components</a>
              </li>
              <li lkBreadcrumbSeparator class="hidden md:block"></li>
              <li lkBreadcrumbItem><span lkBreadcrumbPage>{{ activeFile() }}</span></li>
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
export class Sidebar11Component {
  protected readonly FileIcon = LucideFile;
  protected readonly FolderIcon = LucideFolder;
  protected readonly ChevronRightIcon = LucideChevronRight;

  protected readonly activeFile = signal('button.ts');

  protected readonly changes = [
    { file: 'README.md', state: 'M' },
    { file: 'api/hello/route.ts', state: 'U' },
    { file: 'app/layout.ts', state: 'M' },
  ];

  protected readonly tree: TreeNode[] = [
    {
      name: 'app',
      children: [{ name: 'app.ts' }, { name: 'app.routes.ts' }, { name: 'app.config.ts' }],
    },
    {
      name: 'components',
      children: [{ name: 'button.ts' }, { name: 'card.ts' }, { name: 'dialog.ts' }],
    },
    {
      name: 'lib',
      children: [{ name: 'cn.ts' }],
    },
    { name: 'package.json' },
    { name: 'tsconfig.json' },
  ];
}
