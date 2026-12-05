import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkMarker, LkMarkerContent, LkMarkerIcon, type MarkerVariant } from './marker';

describe('LkMarker', () => {
  it('renders variants and sets aria-hidden on decorative icon', async () => {
    @Component({
      imports: [LkMarker, LkMarkerIcon, LkMarkerContent],
      template: `
        <lk-marker [variant]="variant()">
          <span lkMarkerIcon>★</span>
          <span lkMarkerContent>Today</span>
        </lk-marker>
      `,
    })
    class Host {
      readonly variant = signal<MarkerVariant>('default');
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const marker = root.querySelector('[data-slot="marker"]') as HTMLElement;
    const icon = root.querySelector('[data-slot="marker-icon"]') as HTMLElement;
    const content = root.querySelector('[data-slot="marker-content"]') as HTMLElement;

    expect(marker.getAttribute('data-variant')).toBe('default');
    expect(icon.getAttribute('aria-hidden')).toBe('true');
    expect(content.textContent?.trim()).toBe('Today');

    fixture.componentInstance.variant.set('separator');
    await fixture.whenStable();
    expect(marker.getAttribute('data-variant')).toBe('separator');
    expect(marker.className).toContain('before:bg-border');
    expect(marker.className).toContain('after:bg-border');

    fixture.componentInstance.variant.set('border');
    await fixture.whenStable();
    expect(marker.getAttribute('data-variant')).toBe('border');
    expect(marker.className).toContain('border-b');
  });
});
