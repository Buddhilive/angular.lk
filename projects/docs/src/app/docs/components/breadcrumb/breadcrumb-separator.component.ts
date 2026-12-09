import { Component } from '@angular/core';
import { LucideSlash } from '@lucide/angular';
import {
  LkBreadcrumb,
  LkBreadcrumbItem,
  LkBreadcrumbLink,
  LkBreadcrumbList,
  LkBreadcrumbPage,
  LkBreadcrumbSeparator,
  LkIcon,
} from 'lk';

@Component({
  selector: 'app-breadcrumb-separator',
  imports: [
    LkBreadcrumb,
    LkBreadcrumbList,
    LkBreadcrumbItem,
    LkBreadcrumbLink,
    LkBreadcrumbPage,
    LkBreadcrumbSeparator,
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
          <a lkBreadcrumbLink href="/components">Components</a>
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
export class BreadcrumbSeparatorComponent {
  protected readonly Slash = LucideSlash;
}
