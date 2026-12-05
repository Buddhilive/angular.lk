import { Component } from '@angular/core';
import { LkInput, LkLabel } from 'lk';

@Component({
  selector: 'app-input-file',
  imports: [LkInput, LkLabel],
  template: `
    <div class="grid w-full max-w-sm items-center gap-3">
      <label lkLabel for="input-file-picture">Picture</label>
      <input lkInput id="input-file-picture" type="file" />
    </div>
  `,
})
export class InputFileComponent {}
