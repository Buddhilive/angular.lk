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
  selector: 'app-carousel-orientation',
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
    <div class="mx-auto w-full max-w-xs py-12">
      <lk-carousel orientation="vertical">
        <lk-carousel-content class="-mt-1 h-[200px]">
          @for (slide of slides; track slide) {
            <lk-carousel-item class="pt-1 md:basis-1/2">
              <div class="p-1">
                <lk-card>
                  <lk-card-content class="flex items-center justify-center p-6">
                    <span class="text-3xl font-semibold">{{ slide }}</span>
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
export class CarouselOrientationComponent {
  protected readonly slides = [1, 2, 3, 4, 5];
}
