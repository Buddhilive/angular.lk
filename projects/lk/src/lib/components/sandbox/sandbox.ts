import { booleanAttribute, Component, computed, Directive, inject, input, model } from '@angular/core';
import { ChevronDownIcon, Code2Icon, LucideAngularModule } from 'lucide-angular';
import { cn } from '../../utils/cn';
import {
  LK_COLLAPSIBLE,
  LkCollapsibleContent,
} from '../collapsible';
import {
  LK_TABS,
  LkTabsContent,
  LkTabsList,
  LkTabsTrigger,
  type TabsActivationMode,
  type TabsOrientation,
} from '../tabs';

let nextSandboxTabsId = 0;

/**
 * Collapsible tabbed sandbox container displaying generated code alongside execution/preview tabs.
 */
@Component({
  selector: 'lk-sandbox',
  providers: [{ provide: LK_COLLAPSIBLE, useExisting: LkSandbox }],
  host: {
    'data-slot': 'sandbox',
    '[attr.data-state]': 'open() ? "open" : "closed"',
    '[class]': 'hostClass()',
  },
  template: `<ng-content />`,
})
export class LkSandbox {
  readonly open = model(true);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn('not-prose mb-4 block w-full overflow-hidden rounded-md border border-border bg-card', this.class()),
  );

  toggle(): void {
    if (this.disabled()) return;
    this.open.update((prev) => !prev);
  }
}

@Component({
  selector: 'lk-sandbox-header',
  imports: [LucideAngularModule],
  template: `
    <button
      type="button"
      data-slot="sandbox-header"
      [class]="triggerClass()"
      [attr.aria-expanded]="collapsible.open()"
      [attr.data-state]="collapsible.open() ? 'open' : 'closed'"
      (click)="collapsible.toggle()"
    >
      <div class="flex min-w-0 items-center gap-2">
        <lucide-icon [img]="Code2Icon" class="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        <span class="truncate text-sm font-medium text-foreground">{{ title() }}</span>
        @if (state()) {
          <span class="font-mono text-xs text-muted-foreground">· {{ state() }}</span>
        }
      </div>
      <lucide-icon
        [img]="ChevronDownIcon"
        class="size-4 shrink-0 text-muted-foreground transition-transform duration-200"
        [class.rotate-180]="collapsible.open()"
        aria-hidden="true"
      />
    </button>
  `,
})
export class LkSandboxHeader {
  protected readonly collapsible = inject(LK_COLLAPSIBLE);
  protected readonly Code2Icon = Code2Icon;
  protected readonly ChevronDownIcon = ChevronDownIcon;

  readonly title = input<string>('Sandbox');
  readonly state = input<string | undefined>(undefined);
  readonly class = input<string>('');

  protected readonly triggerClass = computed(() =>
    cn('flex w-full items-center justify-between gap-4 p-3 text-left', this.class()),
  );
}

@Component({
  selector: 'lk-sandbox-content',
  imports: [LkCollapsibleContent],
  template: `
    <lk-collapsible-content>
      <div class="border-t border-border">
        <ng-content />
      </div>
    </lk-collapsible-content>
  `,
})
export class LkSandboxContent {}

@Component({
  selector: 'lk-sandbox-tabs',
  providers: [{ provide: LK_TABS, useExisting: LkSandboxTabs }],
  host: {
    'data-slot': 'sandbox-tabs',
    '[attr.data-orientation]': 'orientation()',
    '[class]': 'tabsClass()',
  },
  template: `<ng-content />`,
})
export class LkSandboxTabs {
  readonly orientation = input<TabsOrientation>('horizontal');
  readonly activationMode = input<TabsActivationMode>('automatic');
  readonly value = model<string>('code');
  readonly class = input<string>('');

  readonly baseId = `lk-sandbox-tabs-${++nextSandboxTabsId}`;

  protected readonly tabsClass = computed(() => cn('flex w-full flex-col gap-0', this.class()));

  triggerId(val: string): string {
    return `${this.baseId}-trigger-${val}`;
  }

  panelId(val: string): string {
    return `${this.baseId}-panel-${val}`;
  }
}

@Directive({
  selector: 'lk-sandbox-tabs-bar, [lkSandboxTabsBar]',
  host: {
    'data-slot': 'sandbox-tabs-bar',
    '[class]': 'hostClass()',
  },
})
export class LkSandboxTabsBar {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('flex w-full items-center justify-between border-b border-border bg-muted/40 px-2', this.class()),
  );
}

@Component({
  selector: 'lk-sandbox-tabs-list',
  imports: [LkTabsList],
  template: `
    <lk-tabs-list variant="line" class="h-9 bg-transparent p-0">
      <ng-content />
    </lk-tabs-list>
  `,
})
export class LkSandboxTabsList {}

@Directive({
  selector: 'button[lkSandboxTabsTrigger]',
  hostDirectives: [
    {
      directive: LkTabsTrigger,
      inputs: ['value', 'disabled'],
    },
  ],
  host: {
    'data-slot': 'sandbox-tabs-trigger',
  },
})
export class LkSandboxTabsTrigger {}

@Component({
  selector: 'lk-sandbox-tab-content',
  imports: [LkTabsContent],
  template: `
    <lk-tabs-content [value]="value()" [class]="panelClass()">
      <ng-content />
    </lk-tabs-content>
  `,
})
export class LkSandboxTabContent {
  readonly value = input.required<string>();
  readonly class = input<string>('');
  protected readonly panelClass = computed(() => cn('p-0', this.class()));
}
