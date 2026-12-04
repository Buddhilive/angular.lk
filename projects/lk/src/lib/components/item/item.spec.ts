import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkItem,
  LkItemActions,
  LkItemContent,
  LkItemDescription,
  LkItemFooter,
  LkItemGroup,
  LkItemHeader,
  LkItemMedia,
  LkItemSeparator,
  LkItemTitle,
} from './item';

describe('LkItem', () => {
  it('renders ItemGroup role="list", Item variants/sizes, and all sub-parts', async () => {
    @Component({
      imports: [
        LkItemGroup,
        LkItem,
        LkItemSeparator,
        LkItemMedia,
        LkItemContent,
        LkItemTitle,
        LkItemDescription,
        LkItemActions,
        LkItemHeader,
        LkItemFooter,
      ],
      template: `
        <lk-item-group>
          <lk-item variant="outline" size="sm">
            <lk-item-header>Header</lk-item-header>
            <lk-item-media variant="icon"><span>I</span></lk-item-media>
            <lk-item-content>
              <lk-item-title>Title</lk-item-title>
              <lk-item-description>Description</lk-item-description>
            </lk-item-content>
            <lk-item-actions><button type="button">Edit</button></lk-item-actions>
            <lk-item-footer>Footer</lk-item-footer>
          </lk-item>
          <lk-item-separator />
          <a lkItem href="#next" variant="muted">Next Item</a>
        </lk-item-group>
      `,
    })
    class TestHost {}

    const fixture = TestBed.configureTestingModule({
      imports: [TestHost],
    }).createComponent(TestHost);
    await fixture.whenStable();

    const root = fixture.nativeElement;
    const group = root.querySelector('lk-item-group') as HTMLElement;
    expect(group.getAttribute('role')).toBe('list');
    expect(group.getAttribute('data-slot')).toBe('item-group');

    const item = root.querySelector('lk-item') as HTMLElement;
    expect(item.getAttribute('data-slot')).toBe('item');
    expect(item.getAttribute('data-variant')).toBe('outline');
    expect(item.getAttribute('data-size')).toBe('sm');
    expect(item.className).toContain('border-border');

    const linkItem = root.querySelector('a[lkItem]') as HTMLElement;
    expect(linkItem.getAttribute('data-variant')).toBe('muted');
    expect(linkItem.className).toContain('bg-muted/50');

    expect(root.querySelector('[data-slot="item-media"]')?.getAttribute('data-variant')).toBe(
      'icon',
    );
    expect(root.querySelector('[data-slot="item-content"]')).not.toBeNull();
    expect(root.querySelector('[data-slot="item-title"]')).not.toBeNull();
    expect(root.querySelector('[data-slot="item-description"]')).not.toBeNull();
    expect(root.querySelector('[data-slot="item-actions"]')).not.toBeNull();
    expect(root.querySelector('[data-slot="item-header"]')).not.toBeNull();
    expect(root.querySelector('[data-slot="item-footer"]')).not.toBeNull();
    expect(root.querySelector('[data-slot="item-separator"]')).not.toBeNull();
  });
});
