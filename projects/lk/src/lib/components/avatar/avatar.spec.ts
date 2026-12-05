import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkAvatar,
  LkAvatarBadge,
  LkAvatarFallback,
  LkAvatarGroup,
  LkAvatarGroupCount,
  LkAvatarImage,
} from './avatar';

describe('LkAvatar', () => {
  it('shows fallback on error or empty src and reveals image on load', async () => {
    @Component({
      imports: [LkAvatar, LkAvatarImage, LkAvatarFallback, LkAvatarBadge],
      template: `
        <lk-avatar [size]="size()">
          <img lkAvatarImage [src]="src()" alt="Ada Lovelace" />
          <lk-avatar-fallback>AL</lk-avatar-fallback>
          <lk-avatar-badge />
        </lk-avatar>
      `,
    })
    class Host {
      readonly src = signal<string | null>('https://example.com/ada.png');
      readonly size = signal<'sm' | 'default' | 'lg'>('lg');
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement.querySelector('[data-slot="avatar"]') as HTMLElement;
    const img = fixture.nativeElement.querySelector('[data-slot="avatar-image"]') as HTMLImageElement;
    const fallback = fixture.nativeElement.querySelector(
      '[data-slot="avatar-fallback"]',
    ) as HTMLElement;
    const badge = fixture.nativeElement.querySelector('[data-slot="avatar-badge"]') as HTMLElement;

    expect(root.getAttribute('data-size')).toBe('lg');
    expect(img.getAttribute('alt')).toBe('Ada Lovelace');
    expect(badge).toBeTruthy();

    // Initially loading -> fallback visible, image hidden
    expect(img.hidden).toBe(true);
    expect(fallback.hidden).toBe(false);

    // Load succeeds -> image visible, fallback hidden
    img.dispatchEvent(new Event('load'));
    await fixture.whenStable();
    expect(img.hidden).toBe(false);
    expect(fallback.hidden).toBe(true);

    // Error -> fallback visible again
    img.dispatchEvent(new Event('error'));
    await fixture.whenStable();
    expect(img.hidden).toBe(true);
    expect(fallback.hidden).toBe(false);

    // Empty src -> fallback visible
    fixture.componentInstance.src.set('');
    await fixture.whenStable();
    expect(img.hidden).toBe(true);
    expect(fallback.hidden).toBe(false);
  });

  it('renders avatar group and overflow count', async () => {
    @Component({
      imports: [LkAvatar, LkAvatarFallback, LkAvatarGroup, LkAvatarGroupCount],
      template: `
        <lk-avatar-group>
          <lk-avatar><lk-avatar-fallback>A</lk-avatar-fallback></lk-avatar>
          <lk-avatar><lk-avatar-fallback>B</lk-avatar-fallback></lk-avatar>
          <lk-avatar-group-count>+3</lk-avatar-group-count>
        </lk-avatar-group>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const group = fixture.nativeElement.querySelector('[data-slot="avatar-group"]');
    const count = fixture.nativeElement.querySelector('[data-slot="avatar-group-count"]');
    expect(group).toBeTruthy();
    expect(count?.textContent?.trim()).toBe('+3');
  });
});
