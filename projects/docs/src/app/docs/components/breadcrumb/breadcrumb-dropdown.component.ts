import { Component } from '@angular/core';
import { LucideChevronDown, LucideSlash } from '@lucide/angular';
import {
  LkBreadcrumb,
  LkBreadcrumbItem,
  LkBreadcrumbLink,
  LkBreadcrumbList,
  LkBreadcrumbPage,
  LkBreadcrumbSeparator,
  LkDropdownMenuContent,
  LkDropdownMenuItem,
  LkDropdownMenuTrigger,
  LkIcon,
} from 'lk';

@Component({
  selector: 'app-breadcrumb-dropdown',
  imports: [
    LkBreadcrumb,
    LkBreadcrumbList,
    LkBreadcrumbItem,
    LkBreadcrumbLink,
    LkBreadcrumbPage,
    LkBreadcrumbSeparator,
    LkDropdownMenuTrigger,
    LkDropdownMenuContent,
    LkDropdownMenuItem,
    LkIcon,
  ],
  template: `
    <lk-breadcrumb>
      <ol lkBreadcrumbList>
        <li lkBreadcrumbItem>
          <a lkBreadcrumbLink href="/">Home</a>
        </li>
        <li lkBreadcrumbSeparator>
          <lk-icon [icon]="Slash" size="xs" />
        </li>
        <li lkBreadcrumbItem>
          <button
            type="button"
            [lkDropdownMenuTrigger]="menu"
            class="flex items-center gap-1 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5"
          >
            Components
            <lk-icon [icon]="ChevronDown" size="xs" />
          </button>
          <ng-template #menu>
            <lk-dropdown-menu-content>
              <button type="button" lkDropdownMenuItem>Documentation</button>
              <button type="button" lkDropdownMenuItem>Themes</button>
              <button type="button" lkDropdownMenuItem>GitHub</button>
            </lk-dropdown-menu-content>
          </ng-template>
        </li>
        <li lkBreadcrumbSeparator>
          <lk-icon [icon]="Slash" size="xs" />
        </li>
        <li lkBreadcrumbItem>
          <span lkBreadcrumbPage>Breadcrumb</span>
        </li>
      </ol>
    </lk-breadcrumb>
  `,
})
export class BreadcrumbDropdownComponent {
  protected readonly Slash = LucideSlash;
  protected readonly ChevronDown = LucideChevronDown;
}
