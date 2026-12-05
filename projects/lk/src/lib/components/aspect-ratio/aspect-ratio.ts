import { Component, computed, input } from '@angular/core';
import { cn } from '../../utils/cn';

/**
 * Displays content within a desired CSS aspect ratio (defaults to `1` if omitted or invalid).
 */
@Component({
  selector: 'lk-aspect-ratio',
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'aspect-ratio',
    '[style.aspect-ratio]': 'safeRatio()',
  },
  template: '<ng-content />',
})
export class LkAspectRatio {
  readonly ratio = input<number>(1);
  readonly class = input<string>('');

  protected readonly safeRatio = computed(() => {
    const value = this.ratio();
    return Number.isFinite(value) && value > 0 ? value : 1;
  });

  protected readonly hostClasses = computed(() =>
    cn('relative block w-full overflow-hidden', this.class()),
  );
}
