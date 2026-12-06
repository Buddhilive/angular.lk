import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkSnippet,
  LkSnippetAddon,
  LkSnippetCopyButton,
  LkSnippetInput,
  LkSnippetText,
} from './snippet';

describe('LkSnippet', () => {
  it('renders CLI snippet input and copy trigger', async () => {
    @Component({
      imports: [
        LkSnippet,
        LkSnippetAddon,
        LkSnippetText,
        LkSnippetInput,
        LkSnippetCopyButton,
      ],
      template: `
        <lk-snippet code="npx @angular-lk/cli add button">
          <lk-snippet-addon>
            <span lkSnippetText>$</span>
          </lk-snippet-addon>
          <lk-snippet-input />
          <button lkSnippetCopyButton></button>
        </lk-snippet>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const input = root.querySelector('input') as HTMLInputElement;
    expect(input.value).toBe('npx @angular-lk/cli add button');
    const copyBtn = root.querySelector('[data-slot="snippet-copy-button"]') as HTMLElement;
    expect(copyBtn).toBeTruthy();
    expect(root.querySelectorAll('button').length).toBe(1);
    expect(copyBtn.querySelector('button')).toBeNull();
  });
});
