import { Component } from '@angular/core';
import {
  LkCard,
  LkCardContent,
  LkCarousel,
  LkCarouselContent,
  LkCarouselItem,
  LkCarouselNext,
  LkCarouselPrevious,
} from 'lk';

@Component({
  selector: 'app-carousel-api',
  imports: [
    LkCard,
    LkCardContent,
    LkCarousel,
    LkCarouselContent,
    LkCarouselItem,
    LkCarouselPrevious,
    LkCarouselNext,
  ],
  template: `
    <div class="mx-auto w-full max-w-xs px-12 py-4">
      <lk-carousel #carousel>
        <lk-carousel-content>
          @for (slide of slides; track slide) {
            <lk-carousel-item>
              <lk-card>
                <lk-card-content class="flex aspect-square items-center justify-center p-6">
                  <span class="text-4xl font-semibold">{{ slide }}</span>
                </lk-card-content>
              </lk-card>
            </lk-carousel-item>
          }
        </lk-carousel-content>
        <button lkCarouselPrevious></button>
        <button lkCarouselNext></button>
      </lk-carousel>
      <div class="py-2 text-center text-sm text-muted-foreground">
        Slide {{ carousel.selectedIndex() + 1 }} of {{ carousel.slideCount() }}
      </div>
    </div>
  `,
})
export class CarouselApiComponent {
  protected readonly slides = [1, 2, 3, 4, 5];
}
