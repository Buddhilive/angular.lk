import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  InjectionToken,
  input,
  PLATFORM_ID,
  signal,
  viewChild,
} from '@angular/core';
import { cn } from '../../utils/cn';

export type ScrollAreaOrientation = 'vertical' | 'horizontal' | 'both';

export const LK_SCROLL_AREA = new InjectionToken<LkScrollArea>('LK_SCROLL_AREA');

/**
 * Custom overlay scrollbar indicator synchronized with `LkScrollArea` viewport metrics.
 */
@Component({
  selector: 'lk-scroll-bar',
  template: `
    @if (visible()) {
      <div
        data-slot="scroll-area-thumb"
        class="bg-border relative rounded-full transition-colors"
        [style.height.%]="orientation() === 'vertical' ? thumbPercent() : 100"
        [style.width.%]="orientation() === 'horizontal' ? thumbPercent() : 100"
        [style.transform]="thumbTransform()"
      ></div>
    }
  `,
  host: {
    'data-slot': 'scroll-area-scrollbar',
    '[attr.data-orientation]': 'orientation()',
    '[class]': 'hostClasses()',
  },
})
export class LkScrollBar {
  private readonly scrollArea = inject(LK_SCROLL_AREA);

  readonly orientation = input<'vertical' | 'horizontal'>('vertical');
  readonly class = input<string>('');

  protected readonly visible = computed(() =>
    this.orientation() === 'vertical'
      ? this.scrollArea.hasVerticalOverflow()
      : this.scrollArea.hasHorizontalOverflow(),
  );

  protected readonly thumbPercent = computed(() =>
    this.orientation() === 'vertical'
      ? this.scrollArea.verticalThumbPercent()
      : this.scrollArea.horizontalThumbPercent(),
  );

  protected readonly thumbTransform = computed(() => {
    const offset =
      this.orientation() === 'vertical'
        ? this.scrollArea.verticalOffsetPercent()
        : this.scrollArea.horizontalOffsetPercent();
    return this.orientation() === 'vertical'
      ? `translateY(${offset}%)`
      : `translateX(${offset}%)`;
  });

  protected readonly hostClasses = computed(() =>
    cn(
      'pointer-events-none flex touch-none p-px transition-colors select-none',
      this.orientation() === 'vertical' &&
        'absolute top-0 right-0 h-full w-2.5 border-l border-l-transparent',
      this.orientation() === 'horizontal' &&
        'absolute right-0 bottom-0 left-0 h-2.5 flex-col border-t border-t-transparent',
      this.class(),
    ),
  );
}

/**
 * Native `overflow: auto` scroll container with custom-styled vertical and horizontal overlay scrollbars.
 */
@Component({
  selector: 'lk-scroll-area',
  imports: [LkScrollBar],
  providers: [{ provide: LK_SCROLL_AREA, useExisting: LkScrollArea }],
  template: `
    <div
      #viewport
      data-slot="scroll-area-viewport"
      tabindex="0"
      class="focus-visible:ring-ring/50 size-full overflow-auto rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:outline-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      (scroll)="syncMetrics()"
    >
      <ng-content />
    </div>
    @if (orientation() === 'vertical' || orientation() === 'both') {
      <lk-scroll-bar orientation="vertical" />
    }
    @if (orientation() === 'horizontal' || orientation() === 'both') {
      <lk-scroll-bar orientation="horizontal" />
    }
  `,
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'scroll-area',
  },
})
export class LkScrollArea {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly viewportRef = viewChild<ElementRef<HTMLDivElement>>('viewport');

  readonly orientation = input<ScrollAreaOrientation>('vertical');
  readonly class = input<string>('');

  private readonly metrics = signal({
    scrollTop: 0,
    scrollLeft: 0,
    scrollHeight: 0,
    clientHeight: 0,
    scrollWidth: 0,
    clientWidth: 0,
  });

  readonly hasVerticalOverflow = computed(() => {
    const m = this.metrics();
    return m.scrollHeight > m.clientHeight + 1;
  });

  readonly hasHorizontalOverflow = computed(() => {
    const m = this.metrics();
    return m.scrollWidth > m.clientWidth + 1;
  });

  readonly verticalThumbPercent = computed(() => {
    const m = this.metrics();
    if (m.scrollHeight <= 0) return 100;
    return Math.max(15, Math.min(100, (m.clientHeight / m.scrollHeight) * 100));
  });

  readonly horizontalThumbPercent = computed(() => {
    const m = this.metrics();
    if (m.scrollWidth <= 0) return 100;
    return Math.max(15, Math.min(100, (m.clientWidth / m.scrollWidth) * 100));
  });

  readonly verticalOffsetPercent = computed(() => {
    const m = this.metrics();
    const maxScroll = m.scrollHeight - m.clientHeight;
    if (maxScroll <= 0) return 0;
    const ratio = m.scrollTop / maxScroll;
    const thumb = this.verticalThumbPercent();
    return ratio * ((100 - thumb) / (thumb / 100));
  });

  readonly horizontalOffsetPercent = computed(() => {
    const m = this.metrics();
    const maxScroll = m.scrollWidth - m.clientWidth;
    if (maxScroll <= 0) return 0;
    const ratio = m.scrollLeft / maxScroll;
    const thumb = this.horizontalThumbPercent();
    return ratio * ((100 - thumb) / (thumb / 100));
  });

  protected readonly hostClasses = computed(() => cn('relative block overflow-hidden', this.class()));

  constructor() {
    if (isPlatformBrowser(this.platformId) && typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(() => this.syncMetrics());
      queueMicrotask(() => {
        const el = this.viewportRef()?.nativeElement;
        if (el) {
          observer.observe(el);
          this.syncMetrics();
        }
      });
      this.destroyRef.onDestroy(() => observer.disconnect());
    }
  }

  syncMetrics(): void {
    const el = this.viewportRef()?.nativeElement;
    if (!el) return;
    this.metrics.set({
      scrollTop: el.scrollTop,
      scrollLeft: el.scrollLeft,
      scrollHeight: el.scrollHeight,
      clientHeight: el.clientHeight,
      scrollWidth: el.scrollWidth,
      clientWidth: el.clientWidth,
    });
  }
}
