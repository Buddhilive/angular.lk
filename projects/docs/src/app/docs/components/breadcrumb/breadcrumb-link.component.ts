import { Component } from '@angular/core';
import {
  LkBreadcrumb,
  LkBreadcrumbItem,
  LkBreadcrumbLink,
  LkBreadcrumbList,
  LkBreadcrumbPage,
  LkBreadcrumbSeparator,
} from 'lk';

@Component({
  selector: 'app-breadcrumb-link',
  imports: [
    LkBreadcrumb,
    LkBreadcrumbList,
    LkBreadcrumbItem,
    LkBreadcrumbLink,
    LkBreadcrumbPage,
    LkBreadcrumbSeparator,
  ],
  template: `
    <lk-breadcrumb>
      <ol lkBreadcrumbList>
        <li lkBreadcrumbItem>
          <a lkBreadcrumbLink href="/">Home</a>
        </li>
        <li lkBreadcrumbSeparator></li>
        <li lkBreadcrumbItem>
          <a lkBreadcrumbLink href="/components">Components</a>
        </li>
        <li lkBreadcrumbSeparator></li>
        <li lkBreadcrumbItem>
          <span lkBreadcrumbPage>Breadcrumb</span>
        </li>
      </ol>
    </lk-breadcrumb>
  `,
})
export class BreadcrumbLinkComponent {}
