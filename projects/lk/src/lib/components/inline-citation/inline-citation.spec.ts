import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkInlineCitation,
  LkInlineCitationCard,
  LkInlineCitationCardBody,
  LkInlineCitationCardTrigger,
  LkInlineCitationCarousel,
  LkInlineCitationCarouselContent,
  LkInlineCitationCarouselHeader,
  LkInlineCitationCarouselIndex,
  LkInlineCitationCarouselItem,
  LkInlineCitationCarouselNext,
  LkInlineCitationCarouselPrev,
  LkInlineCitationQuote,
  LkInlineCitationSource,
  LkInlineCitationText,
} from './inline-citation';

describe('LkInlineCitation', () => {
  it('formats multi-source trigger domain badge and opens hover card carousel', async () => {
    @Component({
      imports: [
        LkInlineCitation,
        LkInlineCitationText,
        LkInlineCitationCard,
        LkInlineCitationCardTrigger,
        LkInlineCitationCardBody,
        LkInlineCitationCarousel,
        LkInlineCitationCarouselHeader,
        LkInlineCitationCarouselPrev,
        LkInlineCitationCarouselNext,
        LkInlineCitationCarouselIndex,
        LkInlineCitationCarouselContent,
        LkInlineCitationCarouselItem,
        LkInlineCitationSource,
        LkInlineCitationQuote,
      ],
      template: `
        <lk-inline-citation>
          <span lkInlineCitationText>Angular signals track reactive dependencies</span>
          <lk-inline-citation-card>
            <button lkInlineCitationCardTrigger [sources]="['https://angular.dev/guide/signals', 'https://ui.shadcn.com']"></button>
            <lk-inline-citation-card-body>
              <lk-inline-citation-carousel>
                <lk-inline-citation-carousel-header>
                  <button lkInlineCitationCarouselPrev></button>
                  <button lkInlineCitationCarouselNext></button>
                  <lk-inline-citation-carousel-index />
                </lk-inline-citation-carousel-header>
                <lk-inline-citation-carousel-content>
                  <lk-inline-citation-carousel-item>
                    <lk-inline-citation-source title="Angular Signals" url="https://angular.dev" />
                    <blockquote lkInlineCitationQuote>Signals notify consumers automatically.</blockquote>
                  </lk-inline-citation-carousel-item>
                  <lk-inline-citation-carousel-item>
                    <lk-inline-citation-source title="Shadcn UI" url="https://ui.shadcn.com" />
                    <blockquote lkInlineCitationQuote>Composable primitives.</blockquote>
                  </lk-inline-citation-carousel-item>
                </lk-inline-citation-carousel-content>
              </lk-inline-citation-carousel>
            </lk-inline-citation-card-body>
          </lk-inline-citation-card>
        </lk-inline-citation>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const trigger = fixture.nativeElement.querySelector(
      '[data-slot="inline-citation-card-trigger"]',
    ) as HTMLButtonElement;
    expect(trigger.textContent?.trim()).toBe('angular.dev +1');

    trigger.dispatchEvent(new MouseEvent('mouseenter'));
    await fixture.whenStable();
    const content = document.querySelector('[data-slot="hover-card-content"]') as HTMLElement;
    const slide = document.querySelector('[data-slot="inline-citation-carousel-item"]') as HTMLElement;
    expect(slide).toBeTruthy();
    expect(slide.className).toContain('basis-full');
    expect(slide.className).toContain('shrink-0');

    // Simulate pointer inside popup and clicking Next to reach last slide (2/2)
    content.dispatchEvent(new MouseEvent('mouseenter'));
    const nextBtn = document.querySelector(
      '[data-slot="inline-citation-carousel-next"]',
    ) as HTMLButtonElement;
    nextBtn.click();
    content.dispatchEvent(new FocusEvent('focusout', { relatedTarget: null }));
    await new Promise((r) => setTimeout(r, 300));
    await fixture.whenStable();

    const indexEl = document.querySelector(
      '[data-slot="inline-citation-carousel-index"]',
    ) as HTMLElement;
    expect(indexEl?.textContent?.trim()).toBe('2/2');
    expect(document.querySelector('[data-slot="hover-card-content"]')).toBeTruthy();
  });
});
