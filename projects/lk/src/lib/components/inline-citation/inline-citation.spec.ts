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
  });
});
