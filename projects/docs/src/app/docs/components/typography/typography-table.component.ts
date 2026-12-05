import { Component } from '@angular/core';

@Component({
  selector: 'app-typography-table',
  template: `
    <div class="my-6 w-full overflow-y-auto">
      <table class="w-full">
        <caption class="sr-only">
          Comparison of the King's Treasury and the people's happiness
        </caption>
        <thead>
          <tr class="m-0 border-t border-border p-0 even:bg-muted">
            <th
              scope="col"
              class="border border-border px-4 py-2 text-left font-bold [&[align=center]]:text-center [&[align=right]]:text-right"
            >
              King's Treasury
            </th>
            <th
              scope="col"
              class="border border-border px-4 py-2 text-left font-bold [&[align=center]]:text-center [&[align=right]]:text-right"
            >
              People's happiness
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="m-0 border-t border-border p-0 even:bg-muted">
            <td class="border border-border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
              Empty
            </td>
            <td class="border border-border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
              Overflowing
            </td>
          </tr>
          <tr class="m-0 border-t border-border p-0 even:bg-muted">
            <td class="border border-border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
              Modest
            </td>
            <td class="border border-border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
              Satisfied
            </td>
          </tr>
          <tr class="m-0 border-t border-border p-0 even:bg-muted">
            <td class="border border-border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
              Full
            </td>
            <td class="border border-border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
              Ecstatic
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
})
export class TypographyTableComponent {}
