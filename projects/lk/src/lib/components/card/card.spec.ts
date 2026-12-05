import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkCard,
  LkCardAction,
  LkCardContent,
  LkCardDescription,
  LkCardFooter,
  LkCardHeader,
  LkCardTitle,
} from './card';

describe('LkCard', () => {
  it('renders all card slots and size variant', async () => {
    @Component({
      imports: [
        LkCard,
        LkCardHeader,
        LkCardTitle,
        LkCardDescription,
        LkCardAction,
        LkCardContent,
        LkCardFooter,
      ],
      template: `
        <lk-card size="sm">
          <lk-card-header>
            <lk-card-title>Project Status</lk-card-title>
            <lk-card-description>Updated 5 minutes ago</lk-card-description>
            <lk-card-action><button type="button">Edit</button></lk-card-action>
          </lk-card-header>
          <lk-card-content>Body content</lk-card-content>
          <lk-card-footer>Footer content</lk-card-footer>
        </lk-card>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('[data-slot="card"]')?.getAttribute('data-size')).toBe('sm');
    expect(root.querySelector('[data-slot="card-header"]')).toBeTruthy();
    expect(root.querySelector('[data-slot="card-title"]')?.textContent).toContain('Project Status');
    expect(root.querySelector('[data-slot="card-description"]')?.textContent).toContain(
      'Updated 5 minutes ago',
    );
    expect(root.querySelector('[data-slot="card-action"]')).toBeTruthy();
    expect(root.querySelector('[data-slot="card-content"]')?.textContent).toContain('Body content');
    expect(root.querySelector('[data-slot="card-footer"]')?.textContent).toContain(
      'Footer content',
    );
  });
});
