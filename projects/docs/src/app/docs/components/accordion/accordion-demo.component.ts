import { Component, signal } from '@angular/core';
import {
  LkAccordion,
  LkAccordionContent,
  LkAccordionItem,
  LkAccordionTrigger,
} from 'lk';

@Component({
  selector: 'app-accordion-demo',
  imports: [LkAccordion, LkAccordionItem, LkAccordionTrigger, LkAccordionContent],
  template: `
    <lk-accordion type="single" [collapsible]="true" [(value)]="value" class="w-full max-w-md">
      <lk-accordion-item value="item-1">
        <lk-accordion-trigger>Is it accessible?</lk-accordion-trigger>
        <lk-accordion-content>
          Yes. It uses native &lt;details&gt; and &lt;summary&gt; elements with keyboard support.
        </lk-accordion-content>
      </lk-accordion-item>
      <lk-accordion-item value="item-2">
        <lk-accordion-trigger>Is it styled?</lk-accordion-trigger>
        <lk-accordion-content>
          Yes. Styled with DESIGN.md oklch tokens and CSS grid-row transitions.
        </lk-accordion-content>
      </lk-accordion-item>
      <lk-accordion-item value="item-3">
        <lk-accordion-trigger>Can I open multiple?</lk-accordion-trigger>
        <lk-accordion-content>
          Set type="multiple" on lk-accordion to allow independent items.
        </lk-accordion-content>
      </lk-accordion-item>
    </lk-accordion>
  `,
})
export class AccordionDemoComponent {
  readonly value = signal<string | string[] | undefined>('item-1');
}
