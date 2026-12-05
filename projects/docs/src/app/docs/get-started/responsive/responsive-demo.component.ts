import { Component, inject } from '@angular/core';
import { injectIsMobile, LkBadge, MOBILE_BREAKPOINT, MobileService } from 'lk';

@Component({
  selector: 'app-responsive-demo',
  imports: [LkBadge],
  template: `
    <div class="space-y-4 rounded-xl border border-border bg-card p-6 text-card-foreground">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p class="text-sm font-medium">Default Mobile Breakpoint (&lt; {{ breakpoint }}px)</p>
          <p class="text-xs text-muted-foreground">
            Powered by <code>MobileService.isMobile()</code> and <code>matchMedia</code>.
          </p>
        </div>
        <lk-badge [variant]="isMobile() ? 'default' : 'secondary'">
          {{ isMobile() ? 'Mobile Viewport' : 'Desktop Viewport' }}
        </lk-badge>
      </div>

      <div class="grid gap-3 border-t border-border pt-4 sm:grid-cols-2">
        <div class="flex items-center justify-between rounded-lg border border-border px-4 py-3">
          <span class="text-sm text-muted-foreground">&lt; 640px (<code>injectIsMobile(640)</code>)</span>
          <span class="font-mono text-xs font-semibold">{{ isSmall() }}</span>
        </div>
        <div class="flex items-center justify-between rounded-lg border border-border px-4 py-3">
          <span class="text-sm text-muted-foreground">&lt; 1024px (<code>observeBreakpoint(1024)</code>)</span>
          <span class="font-mono text-xs font-semibold">{{ isTabletOrBelow() }}</span>
        </div>
      </div>
    </div>
  `,
})
export class ResponsiveDemoComponent {
  private readonly mobileService = inject(MobileService);

  protected readonly breakpoint = MOBILE_BREAKPOINT;
  protected readonly isMobile = this.mobileService.isMobile;
  protected readonly isSmall = injectIsMobile(640);
  protected readonly isTabletOrBelow = this.mobileService.observeBreakpoint(1024);
}
