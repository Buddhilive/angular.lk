import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkBreadcrumb,
  LkBreadcrumbEllipsis,
  LkBreadcrumbItem,
  LkBreadcrumbLink,
  LkBreadcrumbList,
  LkBreadcrumbPage,
  LkBreadcrumbSeparator,
} from './breadcrumb';

describe('LkBreadcrumb', () => {
  it('renders semantic nav landmark, aria-current page, hidden separators, and sr-only ellipsis', () => {
    @Component({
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
            <li lkBreadcrumbSeparator>/</li>
            <li lkBreadcrumbItem>
              <span lkBreadcrumbPage>Components</span>
            </li>
          </ol>
        </lk-breadcrumb>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    fixture.detectChanges();

    const nav = fixture.nativeElement.querySelector('nav') as HTMLElement;
    expect(nav.getAttribute('aria-label')).toBe('breadcrumb');

    const page = fixture.nativeElement.querySelector('[data-slot="breadcrumb-page"]') as HTMLElement;
    expect(page.getAttribute('aria-current')).toBe('page');
    expect(page.getAttribute('aria-disabled')).toBe('true');

    const separators = Array.from(
      fixture.nativeElement.querySelectorAll('[data-slot="breadcrumb-separator"]'),
    ) as HTMLElement[];
    expect(separators).toHaveLength(2);
    expect(separators[0].getAttribute('aria-hidden')).toBe('true');

    const defaultContentSpan = separators[0].querySelector('span.contents') as HTMLElement;
    expect(defaultContentSpan.matches(':empty')).toBe(true);
    const defaultSvg = separators[0].querySelector('svg') as SVGElement;
    expect(defaultSvg).toBeTruthy();
    expect(defaultSvg.classList.contains('hidden')).toBe(false);
    expect(defaultSvg.getAttribute('width')).toBe('14');
    expect(defaultSvg.getAttribute('height')).toBe('14');

    const customContentSpan = separators[1].querySelector('span.contents') as HTMLElement;
    expect(customContentSpan.matches(':empty')).toBe(false);
    expect(separators[1].textContent).toContain('/');

    const ellipsis = fixture.nativeElement.querySelector(
      '[data-slot="breadcrumb-ellipsis"] .sr-only',
    ) as HTMLElement;
    expect(ellipsis.textContent).toBe('More');
  });
});
