import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkSource, LkSources, LkSourcesContent, LkSourcesTrigger } from './sources';

describe('LkSources', () => {
  it('renders collapsible grounding sources with safe links', async () => {
    @Component({
      imports: [LkSources, LkSourcesTrigger, LkSourcesContent, LkSource],
      template: `
        <lk-sources [open]="true">
          <lk-sources-trigger [count]="2" />
          <lk-sources-content>
            <lk-source href="https://angular.dev" title="Angular Docs" />
            <lk-source href="javascript:alert(1)" title="Unsafe Link" />
          </lk-sources-content>
        </lk-sources>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Used 2 sources');
    const links = root.querySelectorAll('a');
    expect(links).toHaveLength(1);
    expect(links[0].getAttribute('href')).toBe('https://angular.dev');
  });
});
