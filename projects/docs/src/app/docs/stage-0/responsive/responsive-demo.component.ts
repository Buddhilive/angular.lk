import { Component, inject } from '@angular/core';
import { MOBILE_BREAKPOINT, MobileService, injectIsMobile } from 'lk';

@Component({
  selector: 'app-responsive-demo',
  template: `
    <div class="rounded-lg border border-border bg-card p-6 text-card-foreground">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p class="text-sm font-medium">Viewport Breakpoint Status</p>
          <p class="text-sm text-muted-foreground">
            Default mobile threshold: {{ mobileBreakpoint }}px
          </p>
        </div>
        <div class="flex gap-3">
          <span
            class="inline-flex items-center rounded-md border border-border px-3 py-1 text-xs font-medium"
          >
            isMobile (&lt; 768px): {{ mobileService.isMobile() ? 'true' : 'false' }}
          </span>
          <span
            class="inline-flex items-center rounded-md border border-border px-3 py-1 text-xs font-medium"
          >
            isTablet (&lt; 1024px): {{ isTablet() ? 'true' : 'false' }}
          </span>
        </div>
      </div>
    </div>
  `,
})
export class ResponsiveDemoComponent {
  protected readonly mobileService = inject(MobileService);
  protected readonly isTablet = injectIsMobile(1024);
  protected readonly mobileBreakpoint = MOBILE_BREAKPOINT;
}
