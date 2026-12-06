import { Component, computed, signal } from '@angular/core';
import {
  LkCodeBlock,
  LkCodeBlockActions,
  LkCodeBlockCopyButton,
  LkCodeBlockHeader,
  LkCodeBlockLanguageSelector,
  LkCodeBlockTitle,
} from 'lk';

const SAMPLES: Record<string, { file: string; code: string }> = {
  typescript: {
    file: 'counter.component.ts',
    code: [
      "import { Component, computed, signal } from '@angular/core';",
      '',
      '@Component({',
      "  selector: 'app-counter',",
      '  template: `<button (click)="count.update(n => n + 1)">{{ doubled() }}</button>`,',
      '})',
      'export class CounterComponent {',
      '  readonly count = signal(1);',
      '  readonly doubled = computed(() => this.count() * 2);',
      '}',
    ].join('\n'),
  },
  json: {
    file: 'registry.json',
    code: '{\n  "name": "angular-lk",\n  "type": "registry:ui",\n  "dependencies": ["shiki", "marked"]\n}',
  },
  bash: {
    file: 'terminal.sh',
    code: 'npx @buddhilive/cli add code-block message prompt-input\nng build lk',
  },
};

@Component({
  selector: 'app-code-block-demo',
  imports: [
    LkCodeBlock,
    LkCodeBlockHeader,
    LkCodeBlockTitle,
    LkCodeBlockActions,
    LkCodeBlockLanguageSelector,
    LkCodeBlockCopyButton,
  ],
  template: `
    <div class="w-full max-w-xl">
      <lk-code-block [code]="active().code" [language]="lang()" [showLineNumbers]="true">
        <lk-code-block-header>
          <lk-code-block-title>{{ active().file }}</lk-code-block-title>
          <lk-code-block-actions>
            <lk-code-block-language-selector
              [value]="lang()"
              [languages]="['typescript', 'json', 'bash']"
              (valueChange)="lang.set($event)"
            />
            <button lkCodeBlockCopyButton></button>
          </lk-code-block-actions>
        </lk-code-block-header>
      </lk-code-block>
    </div>
  `,
})
export class CodeBlockDemoComponent {
  readonly lang = signal('typescript');
  readonly active = computed(() => SAMPLES[this.lang()] ?? SAMPLES['typescript']);
}
