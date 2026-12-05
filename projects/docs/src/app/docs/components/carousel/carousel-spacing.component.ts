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
  selector: 'app-carousel-spacing',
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
    <div class="mx-auto w-full max-w-sm px-12 py-4">
      <lk-carousel>
        <lk-carousel-content class="-ml-1">
          @for (slide of slides; track slide) {
            <lk-carousel-item class="pl-1 md:basis-1/2 lg:basis-1/3">
              <div class="p-1">
                <lk-card>
                  <lk-card-content class="flex aspect-square items-center justify-center p-6">
                    <span class="text-2xl font-semibold">{{ slide }}</span>
                  </lk-card-content>
                </lk-card>
              </div>
            </lk-carousel-item>
          }
        </lk-carousel-content>
        <button lkCarouselPrevious></button>
        <button lkCarouselNext></button>
      </lk-carousel>
    </div>
  `,
})
export class CarouselSpacingComponent {
  protected readonly slides = [1, 2, 3, 4, 5];
}
