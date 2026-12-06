import {
  booleanAttribute,
  Component,
  computed,
  inject,
  InjectionToken,
  input,
  model,
} from '@angular/core';
import { ChevronDown, LucideAngularModule } from 'lucide-angular';
import { cn } from '../../utils/cn';

export type AccordionType = 'single' | 'multiple';

let nextAccordionId = 0;

export const LK_ACCORDION = new InjectionToken<LkAccordion>('LK_ACCORDION');
export const LK_ACCORDION_ITEM = new InjectionToken<LkAccordionItem>('LK_ACCORDION_ITEM');

/**
 * Vertically stacked disclosure headings built on native `<details>` / `<summary>`.
 * Supports `single` (coordinated + native `[name]`) and `multiple` open modes.
 */
@Component({
  selector: 'lk-accordion',
  template: `<ng-content />`,
  providers: [{ provide: LK_ACCORDION, useExisting: LkAccordion }],
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'accordion',
    '[attr.data-type]': 'type()',
  },
})
export class LkAccordion {
  readonly type = input<AccordionType>('single');
  readonly collapsible = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly name = input<string | undefined>(undefined);
  readonly class = input<string>('');

  /** Active item value (`string` in `single` mode, `string[]` in `multiple` mode). */
  readonly value = model<string | string[] | undefined>(undefined);

  readonly groupName = computed(() => this.name() ?? `lk-accordion-${++nextAccordionId}`);

  protected readonly hostClasses = computed(() => cn('block w-full', this.class()));

  isItemOpen(itemValue: string): boolean {
    const current = this.value();
    if (this.type() === 'multiple') {
      return Array.isArray(current) && current.includes(itemValue);
    }
    return current === itemValue;
  }

  setItemOpen(itemValue: string, open: boolean): void {
    if (this.disabled()) return;

    if (this.type() === 'multiple') {
      const current = Array.isArray(this.value()) ? [...(this.value() as string[])] : [];
      if (open && !current.includes(itemValue)) {
        this.value.set([...current, itemValue]);
      } else if (!open && current.includes(itemValue)) {
        this.value.set(current.filter((v) => v !== itemValue));
      }
      return;
    }

    if (open) {
      this.value.set(itemValue);
    } else if (this.value() === itemValue && this.collapsible()) {
      this.value.set(undefined);
    }
  }
}

/**
 * Individual accordion item wrapping a native `<details>` element.
 */
@Component({
  selector: 'lk-accordion-item',
  template: `
    <details
      class="group/accordion-item"
      [open]="isOpen()"
      [attr.data-state]="isOpen() ? 'open' : 'closed'"
      [attr.data-disabled]="isDisabled() ? '' : null"
      (toggle)="onToggle($event)"
    >
      <summary
        [class]="summaryClasses()"
        [attr.aria-disabled]="isDisabled() ? 'true' : null"
        [attr.tabindex]="isDisabled() ? -1 : null"
        (click)="onSummaryClick($event)"
      >
        <ng-content select="lk-accordion-trigger, [lkAccordionTrigger]" />
      </summary>
      <ng-content />
    </details>
  `,
  providers: [{ provide: LK_ACCORDION_ITEM, useExisting: LkAccordionItem }],
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'accordion-item',
    '[attr.data-state]': 'isOpen() ? "open" : "closed"',
    '[attr.data-disabled]': 'isDisabled() ? "" : null',
  },
})
export class LkAccordionItem {
  protected readonly accordion = inject(LK_ACCORDION);

  readonly value = input.required<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');

  readonly isDisabled = computed(() => this.accordion.disabled() || this.disabled());
  readonly isOpen = computed(() => this.accordion.isItemOpen(this.value()));

  protected readonly hostClasses = computed(() =>
    cn('block border-b last:border-b-0', this.class()),
  );

  protected readonly summaryClasses = computed(() =>
    cn(
      'focus-visible:border-ring focus-visible:ring-ring/50 flex w-full cursor-pointer list-none items-start justify-between gap-4 rounded-md outline-none transition-all focus-visible:ring-[3px] [&::-webkit-details-marker]:hidden',
      this.isDisabled() && 'pointer-events-none opacity-50',
    ),
  );

  protected onSummaryClick(event: MouseEvent): void {
    if (this.isDisabled()) {
      event.preventDefault();
      return;
    }

    if (
      this.accordion.type() === 'single' &&
      !this.accordion.collapsible() &&
      this.isOpen()
    ) {
      event.preventDefault();
    }
  }

  protected onToggle(event: Event): void {
    const details = event.target as HTMLDetailsElement | null;
    if (!details) return;

    if (this.isDisabled()) {
      details.open = this.isOpen();
      return;
    }

    if (
      !details.open &&
      this.accordion.type() === 'single' &&
      !this.accordion.collapsible() &&
      this.accordion.isItemOpen(this.value())
    ) {
      // Prevent closing the sole open item when collapsible=false
      details.open = true;
      return;
    }

    this.accordion.setItemOpen(this.value(), details.open);
  }
}

/**
 * Interactive header content projected directly inside the parent accordion `<summary>`.
 */
@Component({
  selector: 'lk-accordion-trigger, [lkAccordionTrigger]',
  imports: [LucideAngularModule],
  template: `
    <span class="flex-1"><ng-content /></span>
    <lucide-icon
      [img]="ChevronDown"
      aria-hidden="true"
      class="text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200 group-open/accordion-item:rotate-180"
    />
  `,
  host: {
    '[class]': 'hostClasses()',
    'data-slot': 'accordion-trigger',
    '[attr.aria-expanded]': 'item.isOpen()',
    '[attr.data-state]': 'item.isOpen() ? "open" : "closed"',
  },
})
export class LkAccordionTrigger {
  protected readonly item = inject(LK_ACCORDION_ITEM);
  protected readonly ChevronDown = ChevronDown;

  readonly class = input<string>('');

  protected readonly hostClasses = computed(() =>
    cn(
      'flex flex-1 items-start justify-between gap-4 py-4 text-left text-sm font-medium transition-all hover:underline',
      this.class(),
    ),
  );
}

/**
 * Collapsible content region for an accordion item with CSS grid-row transition.
 */
@Component({
  selector: 'lk-accordion-content',
  template: `
    <div class="lk-disclosure-panel" [attr.data-state]="item.isOpen() ? 'open' : 'closed'">
      <div class="lk-disclosure-inner">
        <div [class]="innerClasses()">
          <ng-content />
        </div>
      </div>
    </div>
  `,
  host: {
    class: 'block overflow-hidden text-sm',
    'data-slot': 'accordion-content',
    '[attr.data-state]': 'item.isOpen() ? "open" : "closed"',
  },
})
export class LkAccordionContent {
  protected readonly item = inject(LK_ACCORDION_ITEM);

  readonly class = input<string>('');

  protected readonly innerClasses = computed(() => cn('pt-0 pb-4', this.class()));
}
