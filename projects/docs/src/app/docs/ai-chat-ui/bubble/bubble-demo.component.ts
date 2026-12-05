import { Component } from '@angular/core';
import { LkBubble, LkBubbleContent, LkBubbleGroup, LkBubbleReactions } from 'lk';

@Component({
  selector: 'app-bubble-demo',
  imports: [LkBubbleGroup, LkBubble, LkBubbleContent, LkBubbleReactions],
  template: `
    <lk-bubble-group class="w-full max-w-md gap-4">
      <lk-bubble variant="secondary">
        <lk-bubble-content>
          Here is the summary of your deployment logs.
        </lk-bubble-content>
        <lk-bubble-reactions side="bottom" align="end">
          <span class="text-xs">👍 2</span>
        </lk-bubble-reactions>
      </lk-bubble>

      <lk-bubble variant="default" align="end">
        <lk-bubble-content>
          Can you also check the accessibility report?
        </lk-bubble-content>
      </lk-bubble>

      <lk-bubble variant="tinted">
        <lk-bubble-content>
          All WCAG 2.2 AA contrast checks passed with zero errors.
        </lk-bubble-content>
      </lk-bubble>

      <lk-bubble variant="destructive">
        <lk-bubble-content>
          Connection to staging runner timed out.
        </lk-bubble-content>
      </lk-bubble>
    </lk-bubble-group>
  `,
})
export class BubbleDemoComponent {}
