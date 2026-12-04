import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkPagination,
  LkPaginationContent,
  LkPaginationEllipsis,
  LkPaginationItem,
  LkPaginationLink,
  LkPaginationNext,
  LkPaginationPrevious,
} from './pagination';

describe('LkPagination', () => {
  it('renders pagination landmark, active aria-current="page", and click navigation', () => {
    @Component({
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
              <button type="button" lkPaginationPrevious (click)="page.set(1)"></button>
            </li>
            <li lkPaginationItem>
              <a lkPaginationLink [isActive]="page() === 1" (click)="page.set(1)">1</a>
            </li>
            <li lkPaginationItem>
              <a lkPaginationLink [isActive]="page() === 2" (click)="page.set(2)">2</a>
            </li>
            <li lkPaginationItem>
              <span lkPaginationEllipsis></span>
            </li>
            <li lkPaginationItem>
              <button type="button" lkPaginationNext (click)="page.set(2)"></button>
            </li>
          </ul>
        </lk-pagination>
      `,
    })
    class Host {
      readonly page = signal(1);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    fixture.detectChanges();

    const nav = fixture.nativeElement.querySelector('nav') as HTMLElement;
    expect(nav.getAttribute('aria-label')).toBe('pagination');

    const links = Array.from(
      fixture.nativeElement.querySelectorAll('[data-slot="pagination-link"]'),
    ) as HTMLElement[];
    expect(links[0].getAttribute('aria-current')).toBe('page');
    expect(links[1].hasAttribute('aria-current')).toBe(false);

    const next = fixture.nativeElement.querySelector(
      '[data-slot="pagination-next"]',
    ) as HTMLButtonElement;
    expect(next.getAttribute('aria-label')).toBe('Go to next page');
    next.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.page()).toBe(2);
    expect(links[1].getAttribute('aria-current')).toBe('page');
  });
});
