import { Component } from '@angular/core';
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
} from 'lk';

@Component({
  selector: 'app-inline-citation-demo',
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
    <p class="max-w-xl text-sm leading-relaxed text-foreground">
      In Angular 22,
      <lk-inline-citation>
        <span lkInlineCitationText>signals track reactive reads synchronously without manual subscriptions</span>
        <lk-inline-citation-card>
          <button
            lkInlineCitationCardTrigger
            [sources]="['https://angular.dev/guide/signals', 'https://ui.shadcn.com/docs/ai-elements']"
          ></button>
          <lk-inline-citation-card-body>
            <lk-inline-citation-carousel>
              <lk-inline-citation-carousel-header>
                <button lkInlineCitationCarouselPrev></button>
                <button lkInlineCitationCarouselNext></button>
                <lk-inline-citation-carousel-index />
              </lk-inline-citation-carousel-header>
              <lk-inline-citation-carousel-content>
                <lk-inline-citation-carousel-item>
                  <lk-inline-citation-source
                    title="Angular Signals Overview"
                    url="https://angular.dev/guide/signals"
                    description="Reactive primitives for fine-grained change detection."
                  />
                  <blockquote lkInlineCitationQuote>
                    A signal is a wrapper around a value that notifies interested consumers when that value changes.
                  </blockquote>
                </lk-inline-citation-carousel-item>
                <lk-inline-citation-carousel-item>
                  <lk-inline-citation-source
                    title="Shadcn AI Elements"
                    url="https://ui.shadcn.com/docs/ai-elements"
                    description="Composable primitives for citations and grounding."
                  />
                  <blockquote lkInlineCitationQuote>
                    Inline citations connect factual statements to verifiable web or document sources.
                  </blockquote>
                </lk-inline-citation-carousel-item>
              </lk-inline-citation-carousel-content>
            </lk-inline-citation-carousel>
          </lk-inline-citation-card-body>
        </lk-inline-citation-card>
      </lk-inline-citation>
      across templates and computed derivations.
    </p>
  `,
})
export class InlineCitationDemoComponent {}
