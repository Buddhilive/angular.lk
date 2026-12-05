import { Component, DestroyRef, afterNextRender, inject, signal, viewChild } from '@angular/core';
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
  selector: 'app-carousel-plugin',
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
    <div
      class="mx-auto w-full max-w-xs px-12 py-4"
      (mouseenter)="paused.set(true)"
      (mouseleave)="paused.set(false)"
    >
      <lk-carousel [loop]="true">
        <lk-carousel-content>
          @for (slide of slides; track slide) {
            <lk-carousel-item>
              <div class="p-1">
                <lk-card>
                  <lk-card-content class="flex aspect-square items-center justify-center p-6">
                    <span class="text-4xl font-semibold">{{ slide }}</span>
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
export class CarouselPluginComponent {
  private readonly destroyRef = inject(DestroyRef);
  private readonly carousel = viewChild(LkCarousel);
  protected readonly paused = signal(false);
  protected readonly slides = [1, 2, 3, 4, 5];

  constructor() {
    afterNextRender(() => {
      const id = setInterval(() => {
        if (!this.paused()) {
          this.carousel()?.scrollNext();
        }
      }, 2000);
      this.destroyRef.onDestroy(() => clearInterval(id));
    });
  }
}
