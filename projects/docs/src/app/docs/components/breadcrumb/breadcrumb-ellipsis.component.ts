import { Component } from '@angular/core';
import {
  LkBreadcrumb,
  LkBreadcrumbEllipsis,
  LkBreadcrumbItem,
  LkBreadcrumbLink,
  LkBreadcrumbList,
  LkBreadcrumbPage,
  LkBreadcrumbSeparator,
} from 'lk';

@Component({
  selector: 'app-breadcrumb-ellipsis',
  imports: [
    LkBreadcrumb,
    LkBreadcrumbList,
    LkBreadcrumbItem,
    LkBreadcrumbLink,
    LkBreadcrumbPage,
    LkBreadcrumbSeparator,
    LkBreadcrumbEllipsis,
  ],
  template: `
    <lk-breadcrumb>
      <ol lkBreadcrumbList>
        <li lkBreadcrumbItem>
          <a lkBreadcrumbLink href="/">Home</a>
        </li>
        <li lkBreadcrumbSeparator></li>
        <li lkBreadcrumbItem>
          <span lkBreadcrumbEllipsis></span>
        </li>
        <li lkBreadcrumbSeparator></li>
        <li lkBreadcrumbItem>
          <a lkBreadcrumbLink href="/docs/components">Components</a>
        </li>
        <li lkBreadcrumbSeparator></li>
        <li lkBreadcrumbItem>
          <span lkBreadcrumbPage>Breadcrumb</span>
        </li>
      </ol>
    </lk-breadcrumb>
  `,
})
export class BreadcrumbEllipsisComponent {}
