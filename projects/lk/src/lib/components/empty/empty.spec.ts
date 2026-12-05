import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkEmpty,
  LkEmptyContent,
  LkEmptyDescription,
  LkEmptyHeader,
  LkEmptyMedia,
  LkEmptyTitle,
} from './empty';

describe('LkEmpty', () => {
  it('renders all 6 empty-state sub-parts with matching data-slot and variant attributes', async () => {
    @Component({
      imports: [
        LkEmpty,
        LkEmptyHeader,
        LkEmptyMedia,
        LkEmptyTitle,
        LkEmptyDescription,
        LkEmptyContent,
      ],
      template: `
        <lk-empty class="border">
          <lk-empty-header>
            <lk-empty-media variant="icon"><span>Icon</span></lk-empty-media>
            <lk-empty-title>No projects</lk-empty-title>
            <lk-empty-description>Create a project to get started.</lk-empty-description>
          </lk-empty-header>
          <lk-empty-content><button type="button">New Project</button></lk-empty-content>
        </lk-empty>
      `,
    })
    class TestHost {}

    const fixture = TestBed.configureTestingModule({
      imports: [TestHost],
    }).createComponent(TestHost);
    await fixture.whenStable();

    const root = fixture.nativeElement;
    expect(root.querySelector('[data-slot="empty"]')?.className).toContain('border');
    expect(root.querySelector('[data-slot="empty-header"]')).not.toBeNull();
    const media = root.querySelector('[data-slot="empty-icon"]') as HTMLElement;
    expect(media.getAttribute('data-variant')).toBe('icon');
    expect(media.className).toContain('bg-muted');
    expect(root.querySelector('[data-slot="empty-title"]')?.textContent?.trim()).toBe('No projects');
    expect(root.querySelector('[data-slot="empty-description"]')?.textContent?.trim()).toBe(
      'Create a project to get started.',
    );
    expect(root.querySelector('[data-slot="empty-content"]')).not.toBeNull();
  });
});
