import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkTable,
  LkTableBody,
  LkTableCaption,
  LkTableCell,
  LkTableFooter,
  LkTableHead,
  LkTableHeader,
  LkTableRow,
} from './table';

describe('LkTable', () => {
  it('wraps semantic table in overflow container and marks selected rows', async () => {
    @Component({
      imports: [
        LkTable,
        LkTableHeader,
        LkTableBody,
        LkTableFooter,
        LkTableRow,
        LkTableHead,
        LkTableCell,
        LkTableCaption,
      ],
      template: `
        <lk-table>
          <caption lkTableCaption>
            Recent invoices
          </caption>
          <thead lkTableHeader>
            <tr lkTableRow>
              <th lkTableHead scope="col">Invoice</th>
              <th lkTableHead scope="col">Amount</th>
            </tr>
          </thead>
          <tbody lkTableBody>
            <tr lkTableRow [selected]="true">
              <td lkTableCell>INV-001</td>
              <td lkTableCell>$250.00</td>
            </tr>
            <tr lkTableRow>
              <td lkTableCell>INV-002</td>
              <td lkTableCell>$150.00</td>
            </tr>
          </tbody>
          <tfoot lkTableFooter>
            <tr lkTableRow>
              <td lkTableCell>Total</td>
              <td lkTableCell>$400.00</td>
            </tr>
          </tfoot>
        </lk-table>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const container = root.querySelector('[data-slot="table-container"]') as HTMLElement;
    const table = root.querySelector('table[data-slot="table"]') as HTMLTableElement;
    const rows = Array.from(root.querySelectorAll('tbody tr[data-slot="table-row"]'));

    expect(container.className).toContain('overflow-x-auto');
    expect(table).toBeTruthy();
    expect(root.querySelector('caption[data-slot="table-caption"]')?.textContent).toContain(
      'Recent invoices',
    );
    expect(rows[0].getAttribute('data-state')).toBe('selected');
    expect(rows[1].getAttribute('data-state')).toBeNull();
    expect(root.querySelector('tfoot[data-slot="table-footer"]')).toBeTruthy();
  });
});
