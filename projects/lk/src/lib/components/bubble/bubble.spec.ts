import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkBubble,
  LkBubbleContent,
  LkBubbleGroup,
  LkBubbleReactions,
  type BubbleAlign,
  type BubbleReactionsSide,
  type BubbleVariant,
} from './bubble';

describe('LkBubble', () => {
  it('renders variants, alignments, interactive content, and floating reactions', async () => {
    @Component({
      imports: [LkBubbleGroup, LkBubble, LkBubbleContent, LkBubbleReactions],
      template: `
        <lk-bubble-group>
          <lk-bubble [variant]="variant()" [align]="align()">
            <lk-bubble-content>Hello there</lk-bubble-content>
            <lk-bubble-reactions [side]="side()" [align]="reactionAlign()">
              👍 2
            </lk-bubble-reactions>
          </lk-bubble>
        </lk-bubble-group>
      `,
    })
    class Host {
      readonly variant = signal<BubbleVariant>('default');
      readonly align = signal<BubbleAlign>('start');
      readonly side = signal<BubbleReactionsSide>('bottom');
      readonly reactionAlign = signal<BubbleAlign>('end');
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const group = root.querySelector('[data-slot="bubble-group"]') as HTMLElement;
    const bubble = root.querySelector('[data-slot="bubble"]') as HTMLElement;
    const content = root.querySelector('[data-slot="bubble-content"]') as HTMLElement;
    const reactions = root.querySelector('[data-slot="bubble-reactions"]') as HTMLElement;

    expect(group).toBeTruthy();
    expect(bubble.getAttribute('data-variant')).toBe('default');
    expect(bubble.getAttribute('data-align')).toBe('start');
    expect(bubble.className).toContain('*:data-[slot=bubble-content]:bg-primary');
    expect(content.className).toContain('rounded-xl');
    expect(reactions.getAttribute('data-side')).toBe('bottom');
    expect(reactions.getAttribute('data-align')).toBe('end');
    expect(reactions.className).toContain('bottom-0');
    expect(reactions.className).toContain('right-3');

    const variants: BubbleVariant[] = [
      'secondary',
      'muted',
      'tinted',
      'outline',
      'ghost',
      'destructive',
    ];
    for (const v of variants) {
      fixture.componentInstance.variant.set(v);
      await fixture.whenStable();
      expect(bubble.getAttribute('data-variant')).toBe(v);
    }

    fixture.componentInstance.align.set('end');
    fixture.componentInstance.side.set('top');
    fixture.componentInstance.reactionAlign.set('start');
    await fixture.whenStable();

    expect(bubble.getAttribute('data-align')).toBe('end');
    expect(reactions.getAttribute('data-side')).toBe('top');
    expect(reactions.getAttribute('data-align')).toBe('start');
    expect(reactions.className).toContain('top-0');
    expect(reactions.className).toContain('left-3');
  });
});
