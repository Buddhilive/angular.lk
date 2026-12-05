import { Component } from '@angular/core';
import {
  LkTable,
  LkTableBody,
  LkTableCaption,
  LkTableCell,
  LkTableFooter,
  LkTableHead,
  LkTableHeader,
  LkTableRow,
} from 'lk';

@Component({
  selector: 'app-table-demo',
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
    <div class="rounded-lg border border-border bg-card p-4">
      <lk-table>
        <caption lkTableCaption>
          A list of your recent invoices.
        </caption>
        <thead lkTableHeader>
          <tr lkTableRow>
            <th lkTableHead scope="col" class="w-[100px]">Invoice</th>
            <th lkTableHead scope="col">Status</th>
            <th lkTableHead scope="col">Method</th>
            <th lkTableHead scope="col" class="text-right">Amount</th>
          </tr>
        </thead>
        <tbody lkTableBody>
          <tr lkTableRow [selected]="true">
            <td lkTableCell class="font-medium">INV001</td>
            <td lkTableCell>Paid</td>
            <td lkTableCell>Credit Card</td>
            <td lkTableCell class="text-right">$250.00</td>
          </tr>
          <tr lkTableRow>
            <td lkTableCell class="font-medium">INV002</td>
            <td lkTableCell>Pending</td>
            <td lkTableCell>PayPal</td>
            <td lkTableCell class="text-right">$150.00</td>
          </tr>
        </tbody>
        <tfoot lkTableFooter>
          <tr lkTableRow>
            <td lkTableCell colspan="3">Total</td>
            <td lkTableCell class="text-right">$400.00</td>
          </tr>
        </tfoot>
      </lk-table>
    </div>
  `,
})
export class TableDemoComponent {}
