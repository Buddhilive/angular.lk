import { Component, computed, Directive, input } from '@angular/core';
import { cn } from '../../utils/cn';

@Component({
  selector: 'lk-table',
  host: {
    class: 'block w-full',
  },
  template: `
    <div data-slot="table-container" class="relative w-full overflow-x-auto">
      <table data-slot="table" [class]="tableClass()">
        <ng-content />
      </table>
    </div>
  `,
})
export class LkTable {
  readonly class = input<string>('');

  protected readonly tableClass = computed(() =>
    cn('w-full caption-bottom text-sm', this.class()),
  );
}

@Directive({
  selector: 'thead[lkTableHeader]',
  host: {
    'data-slot': 'table-header',
    '[class]': 'hostClass()',
  },
})
export class LkTableHeader {
  readonly class = input<string>('');

  protected readonly hostClass = computed(() => cn('[&_tr]:border-b', this.class()));
}

@Directive({
  selector: 'tbody[lkTableBody]',
  host: {
    'data-slot': 'table-body',
    '[class]': 'hostClass()',
  },
})
export class LkTableBody {
  readonly class = input<string>('');

  protected readonly hostClass = computed(() => cn('[&_tr:last-child]:border-0', this.class()));
}

@Directive({
  selector: 'tfoot[lkTableFooter]',
  host: {
    'data-slot': 'table-footer',
    '[class]': 'hostClass()',
  },
})
export class LkTableFooter {
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn('border-t bg-muted/50 font-medium [&>tr]:last:border-b-0', this.class()),
  );
}

@Directive({
  selector: 'tr[lkTableRow]',
  host: {
    'data-slot': 'table-row',
    '[attr.data-state]': "selected() ? 'selected' : null",
    '[class]': 'hostClass()',
  },
})
export class LkTableRow {
  readonly selected = input<boolean>(false);
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn(
      'border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted',
      this.class(),
    ),
  );
}

@Directive({
  selector: 'th[lkTableHead]',
  host: {
    'data-slot': 'table-head',
    '[class]': 'hostClass()',
  },
})
export class LkTableHead {
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn(
      'h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]',
      this.class(),
    ),
  );
}

@Directive({
  selector: 'td[lkTableCell]',
  host: {
    'data-slot': 'table-cell',
    '[class]': 'hostClass()',
  },
})
export class LkTableCell {
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn(
      'p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]',
      this.class(),
    ),
  );
}

@Directive({
  selector: 'caption[lkTableCaption]',
  host: {
    'data-slot': 'table-caption',
    '[class]': 'hostClass()',
  },
})
export class LkTableCaption {
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn('mt-4 text-sm text-muted-foreground', this.class()),
  );
}
