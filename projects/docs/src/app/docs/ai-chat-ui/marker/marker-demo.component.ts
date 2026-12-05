import { Component } from '@angular/core';
import { LucideAngularModule, SparklesIcon } from 'lucide-angular';
import { LkMarker, LkMarkerContent, LkMarkerIcon } from 'lk';

@Component({
  selector: 'app-marker-demo',
  imports: [LucideAngularModule, LkMarker, LkMarkerIcon, LkMarkerContent],
  template: `
    <div class="flex w-full max-w-md flex-col gap-4">
      <lk-marker variant="separator">
        <span lkMarkerContent>Today</span>
      </lk-marker>

      <lk-marker>
        <span lkMarkerIcon>
          <lucide-icon [img]="SparklesIcon" class="size-4" />
        </span>
        <span lkMarkerContent>Model switched to Gemini 4</span>
      </lk-marker>

      <lk-marker variant="border">
        <span lkMarkerContent>End of archived thread</span>
      </lk-marker>
    </div>
  `,
})
export class MarkerDemoComponent {
  protected readonly SparklesIcon = SparklesIcon;
}
