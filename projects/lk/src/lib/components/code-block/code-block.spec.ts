import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkCodeBlock,
  LkCodeBlockActions,
  LkCodeBlockCopyButton,
  LkCodeBlockHeader,
  LkCodeBlockLanguageSelector,
  LkCodeBlockTitle,
} from './code-block';

describe('LkCodeBlock', () => {
  it('renders code block header, title, language selector, and copy button', async () => {
    @Component({
      imports: [
        LkCodeBlock,
        LkCodeBlockHeader,
        LkCodeBlockTitle,
        LkCodeBlockActions,
        LkCodeBlockCopyButton,
        LkCodeBlockLanguageSelector,
      ],
      template: `
        <lk-code-block [code]="code()" [language]="lang()" [showLineNumbers]="true">
          <lk-code-block-header>
            <lk-code-block-title>app.ts</lk-code-block-title>
            <lk-code-block-actions>
              <lk-code-block-language-selector
                [value]="lang()"
                (valueChange)="lang.set($event)"
              />
              <button lkCodeBlockCopyButton></button>
            </lk-code-block-actions>
          </lk-code-block-header>
        </lk-code-block>
      `,
    })
    class Host {
      readonly code = signal('const answer = 42;');
      readonly lang = signal('typescript');
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('app.ts');
    expect(root.textContent).toContain('const answer = 42;');
    expect(root.querySelector('[data-slot="code-block-copy-button"]')).toBeTruthy();
  });
});
