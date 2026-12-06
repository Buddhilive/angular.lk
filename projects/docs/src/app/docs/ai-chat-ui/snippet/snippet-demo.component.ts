import { Component } from '@angular/core';
import {
  LkSnippet,
  LkSnippetAddon,
  LkSnippetCopyButton,
  LkSnippetInput,
  LkSnippetText,
} from 'lk';

@Component({
  selector: 'app-snippet-demo',
  imports: [LkSnippet, LkSnippetAddon, LkSnippetText, LkSnippetInput, LkSnippetCopyButton],
  template: `
    <div class="flex w-full max-w-lg flex-col gap-3">
      <lk-snippet code="npx @angular-lk/cli add conversation prompt-input">
        <lk-snippet-addon>
          <span lkSnippetText>$</span>
        </lk-snippet-addon>
        <lk-snippet-input />
        <button lkSnippetCopyButton></button>
      </lk-snippet>
    </div>
  `,
})
export class SnippetDemoComponent {}
