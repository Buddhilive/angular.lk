import { Component } from '@angular/core';
import { LkSource, LkSources, LkSourcesContent, LkSourcesTrigger } from 'lk';

@Component({
  selector: 'app-sources-demo',
  imports: [LkSources, LkSourcesTrigger, LkSourcesContent, LkSource],
  template: `
    <div class="w-full max-w-xl">
      <lk-sources [open]="true">
        <lk-sources-trigger [count]="3" />
        <lk-sources-content>
          <lk-source href="https://angular.dev/guide/signals" title="Angular Signals Guide" />
          <lk-source href="https://ui.shadcn.com/docs/ai-elements" title="Shadcn AI Elements Specification" />
          <lk-source href="https://shiki.style/guide/" title="Shiki Syntax Highlighter Docs" />
        </lk-sources-content>
      </lk-sources>
    </div>
  `,
})
export class SourcesDemoComponent {}
