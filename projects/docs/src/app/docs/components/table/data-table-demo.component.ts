import { CurrencyPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { LucideArrowUpDown, LucideChevronDown, LucideEllipsis } from '@lucide/angular';
import {
  LkButton,
  LkCheckbox,
  LkDropdownMenuCheckboxItem,
  LkDropdownMenuContent,
  LkDropdownMenuItem,
  LkDropdownMenuLabel,
  LkDropdownMenuSeparator,
  LkDropdownMenuTrigger,
  LkIcon,
  LkInput,
  LkTable,
  LkTableBody,
  LkTableCaption,
  LkTableCell,
  LkTableHead,
  LkTableHeader,
  LkTableRow,
} from 'lk';

export interface Payment {
  id: string;
  amount: number;
  status: 'pending' | 'processing' | 'success' | 'failed';
  email: string;
}

const PAYMENTS: readonly Payment[] = [
  { id: 'm5gr84i9', amount: 316, status: 'success', email: 'ken99@example.com' },
  { id: '3u1reuv4', amount: 242, status: 'success', email: 'Abe45@example.com' },
  { id: 'derv1ws0', amount: 837, status: 'processing', email: 'Monserrat44@example.com' },
  { id: '5kma53ae', amount: 874, status: 'success', email: 'Silas22@example.com' },
  { id: 'bhqecj4p', amount: 721, status: 'failed', email: 'carmella@example.com' },
];

@Component({
  selector: 'app-data-table-demo',
  imports: [
    CurrencyPipe,
    LkButton,
    LkCheckbox,
    LkDropdownMenuCheckboxItem,
    LkDropdownMenuContent,
    LkDropdownMenuItem,
    LkDropdownMenuLabel,
    LkDropdownMenuSeparator,
    LkDropdownMenuTrigger,
    LkIcon,
    LkInput,
    LkTable,
    LkTableBody,
    LkTableCaption,
    LkTableCell,
    LkTableHead,
    LkTableHeader,
    LkTableRow,
  ],
  template: `
    <div class="w-full rounded-lg border border-border bg-card p-4">
      <div class="flex items-center gap-4 pb-4">
        <input
          lkInput
          type="text"
          placeholder="Filter emails..."
          aria-label="Filter emails"
          class="max-w-sm"
          [value]="emailFilter()"
          (input)="onFilterInput($event)"
        />
        <button
          lkButton
          variant="outline"
          type="button"
          class="ml-auto"
          [lkDropdownMenuTrigger]="columnsMenu"
        >
          Columns
          <lk-icon [icon]="chevronDownIcon" size="sm" />
        </button>
        <ng-template #columnsMenu>
          <lk-dropdown-menu-content class="w-44">
            <button
              type="button"
              lkDropdownMenuCheckboxItem
              [checked]="showStatus()"
              (checkedChange)="showStatus.set($event)"
            >
              Status
            </button>
            <button
              type="button"
              lkDropdownMenuCheckboxItem
              [checked]="showEmail()"
              (checkedChange)="showEmail.set($event)"
            >
              Email
            </button>
            <button
              type="button"
              lkDropdownMenuCheckboxItem
              [checked]="showAmount()"
              (checkedChange)="showAmount.set($event)"
            >
              Amount
            </button>
          </lk-dropdown-menu-content>
        </ng-template>
      </div>

      <div class="overflow-hidden rounded-md border border-border">
        <lk-table>
          <caption lkTableCaption class="sr-only">
            Payments data table with sorting, filtering, and row selection.
          </caption>
          <thead lkTableHeader>
            <tr lkTableRow>
              <th lkTableHead scope="col" class="w-[40px]">
                <lk-checkbox
                  aria-label="Select all rows"
                  [checked]="allSelected()"
                  [indeterminate]="someSelected()"
                  (checkedChange)="toggleAll($event)"
                />
              </th>
              @if (showStatus()) {
                <th lkTableHead scope="col">Status</th>
              }
              @if (showEmail()) {
                <th lkTableHead scope="col">
                  <button
                    lkButton
                    variant="ghost"
                    type="button"
                    class="-ml-3"
                    (click)="toggleEmailSort()"
                  >
                    Email
                    <lk-icon [icon]="sortIcon" size="sm" />
                  </button>
                </th>
              }
              @if (showAmount()) {
                <th lkTableHead scope="col" class="text-right">Amount</th>
              }
              <th lkTableHead scope="col" class="w-[48px]">
                <span class="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody lkTableBody>
            @for (row of pagedRows(); track row.id) {
              <tr lkTableRow [selected]="selectedIds().has(row.id)">
                <td lkTableCell>
                  <lk-checkbox
                    [attr.aria-label]="'Select row ' + row.email"
                    [checked]="selectedIds().has(row.id)"
                    (checkedChange)="toggleRow(row.id, $event)"
                  />
                </td>
                @if (showStatus()) {
                  <td lkTableCell class="capitalize">{{ row.status }}</td>
                }
                @if (showEmail()) {
                  <td lkTableCell class="lowercase">{{ row.email }}</td>
                }
                @if (showAmount()) {
                  <td lkTableCell class="text-right font-medium">
                    {{ row.amount | currency: 'USD' : 'symbol' : '1.2-2' }}
                  </td>
                }
                <td lkTableCell>
                  <button
                    lkButton
                    variant="ghost"
                    type="button"
                    class="size-8 p-0"
                    [attr.aria-label]="'Open actions for ' + row.email"
                    [lkDropdownMenuTrigger]="rowMenu"
                  >
                    <lk-icon [icon]="moreIcon" size="sm" />
                  </button>
                  <ng-template #rowMenu>
                    <lk-dropdown-menu-content class="w-48">
                      <lk-dropdown-menu-label>Actions</lk-dropdown-menu-label>
                      <button type="button" lkDropdownMenuItem (click)="copyPaymentId(row.id)">
                        Copy payment ID
                      </button>
                      <lk-dropdown-menu-separator />
                      <button type="button" lkDropdownMenuItem>View customer</button>
                      <button type="button" lkDropdownMenuItem>View payment details</button>
                    </lk-dropdown-menu-content>
                  </ng-template>
                </td>
              </tr>
            } @empty {
              <tr lkTableRow>
                <td lkTableCell [attr.colspan]="visibleColumnCount()" class="h-24 text-center">
                  No results.
                </td>
              </tr>
            }
          </tbody>
        </lk-table>
      </div>

      <div class="flex items-center justify-end space-x-2 pt-4">
        <div class="flex-1 text-sm text-muted-foreground">
          {{ selectedFilteredCount() }} of {{ filteredRows().length }} row(s) selected.
        </div>
        <div class="space-x-2">
          <button
            lkButton
            variant="outline"
            size="sm"
            type="button"
            [disabled]="pageIndex() === 0"
            (click)="previousPage()"
          >
            Previous
          </button>
          <button
            lkButton
            variant="outline"
            size="sm"
            type="button"
            [disabled]="pageIndex() >= totalPages() - 1"
            (click)="nextPage()"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  `,
})
export class DataTableDemoComponent {
  protected readonly sortIcon = LucideArrowUpDown;
  protected readonly chevronDownIcon = LucideChevronDown;
  protected readonly moreIcon = LucideEllipsis;

  protected readonly emailFilter = signal('');
  protected readonly sortDirection = signal<'asc' | 'desc' | null>(null);
  protected readonly showStatus = signal(true);
  protected readonly showEmail = signal(true);
  protected readonly showAmount = signal(true);
  protected readonly selectedIds = signal<ReadonlySet<string>>(new Set());
  protected readonly pageIndex = signal(0);
  protected readonly pageSize = 5;

  protected readonly filteredRows = computed(() => {
    const query = this.emailFilter().trim().toLowerCase();
    const dir = this.sortDirection();
    let rows = PAYMENTS.filter((row) => !query || row.email.toLowerCase().includes(query));
    if (dir) {
      rows = [...rows].sort((a, b) =>
        dir === 'asc'
          ? a.email.localeCompare(b.email)
          : b.email.localeCompare(a.email),
      );
    }
    return rows;
  });

  protected readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.filteredRows().length / this.pageSize)),
  );

  protected readonly pagedRows = computed(() => {
    const start = this.pageIndex() * this.pageSize;
    return this.filteredRows().slice(start, start + this.pageSize);
  });

  protected readonly allSelected = computed(() => {
    const rows = this.pagedRows();
    return rows.length > 0 && rows.every((row) => this.selectedIds().has(row.id));
  });

  protected readonly someSelected = computed(() => {
    const rows = this.pagedRows();
    const count = rows.filter((row) => this.selectedIds().has(row.id)).length;
    return count > 0 && count < rows.length;
  });

  protected readonly selectedFilteredCount = computed(() =>
    this.filteredRows().filter((row) => this.selectedIds().has(row.id)).length,
  );

  protected readonly visibleColumnCount = computed(
    () =>
      2 +
      (this.showStatus() ? 1 : 0) +
      (this.showEmail() ? 1 : 0) +
      (this.showAmount() ? 1 : 0),
  );

  protected onFilterInput(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    this.emailFilter.set(target?.value ?? '');
    this.pageIndex.set(0);
  }

  protected toggleEmailSort(): void {
    this.sortDirection.update((dir) => (dir === 'asc' ? 'desc' : 'asc'));
  }

  protected toggleAll(checked: boolean): void {
    const next = new Set(this.selectedIds());
    for (const row of this.pagedRows()) {
      if (checked) {
        next.add(row.id);
      } else {
        next.delete(row.id);
      }
    }
    this.selectedIds.set(next);
  }

  protected toggleRow(id: string, checked: boolean): void {
    const next = new Set(this.selectedIds());
    if (checked) {
      next.add(id);
    } else {
      next.delete(id);
    }
    this.selectedIds.set(next);
  }

  protected previousPage(): void {
    this.pageIndex.update((p) => Math.max(0, p - 1));
  }

  protected nextPage(): void {
    this.pageIndex.update((p) => Math.min(this.totalPages() - 1, p + 1));
  }

  protected copyPaymentId(id: string): void {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(id);
    }
  }
}
