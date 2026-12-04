import { Component, signal } from '@angular/core';
import {
  LkPagination,
  LkPaginationContent,
  LkPaginationEllipsis,
  LkPaginationItem,
  LkPaginationLink,
  LkPaginationNext,
  LkPaginationPrevious,
} from 'lk';

@Component({
  selector: 'app-pagination-demo',
  imports: [
    LkPagination,
    LkPaginationContent,
    LkPaginationItem,
    LkPaginationLink,
    LkPaginationPrevious,
    LkPaginationNext,
    LkPaginationEllipsis,
  ],
  template: `
    <lk-pagination>
      <ul lkPaginationContent>
        <li lkPaginationItem>
          <button type="button" lkPaginationPrevious (click)="prev()"></button>
        </li>
        @for (p of [1, 2, 3]; track p) {
          <li lkPaginationItem>
            <button type="button" lkPaginationLink [isActive]="page() === p" (click)="page.set(p)">
              {{ p }}
            </button>
          </li>
        }
        <li lkPaginationItem><span lkPaginationEllipsis></span></li>
        <li lkPaginationItem>
          <button type="button" lkPaginationNext (click)="next()"></button>
        </li>
      </ul>
    </lk-pagination>
  `,
})
export class PaginationDemoComponent {
  readonly page = signal(1);
  prev(): void {
    this.page.update((p) => Math.max(1, p - 1));
  }
  next(): void {
    this.page.update((p) => Math.min(3, p + 1));
  }
}
