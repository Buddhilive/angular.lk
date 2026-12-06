import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkChainOfThought,
  LkChainOfThoughtContent,
  LkChainOfThoughtHeader,
  LkChainOfThoughtSearchResult,
  LkChainOfThoughtSearchResults,
  LkChainOfThoughtStep,
} from './chain-of-thought';

describe('LkChainOfThought', () => {
  it('renders chain of thought header, steps, and search results', async () => {
    @Component({
      imports: [
        LkChainOfThought,
        LkChainOfThoughtHeader,
        LkChainOfThoughtContent,
        LkChainOfThoughtStep,
        LkChainOfThoughtSearchResults,
        LkChainOfThoughtSearchResult,
      ],
      template: `
        <lk-chain-of-thought [open]="true">
          <lk-chain-of-thought-header>Reasoning steps</lk-chain-of-thought-header>
          <lk-chain-of-thought-content>
            <lk-chain-of-thought-step label="Search docs" status="complete" description="Found 2 guides">
              <lk-chain-of-thought-search-results>
                <span lkChainOfThoughtSearchResult>signals.md</span>
                <span lkChainOfThoughtSearchResult>forms.md</span>
              </lk-chain-of-thought-search-results>
            </lk-chain-of-thought-step>
          </lk-chain-of-thought-content>
        </lk-chain-of-thought>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('[data-slot="chain-of-thought"]')).toBeTruthy();
    expect(root.querySelectorAll('[data-slot="chain-of-thought-search-result"]').length).toBe(2);
    expect(root.textContent).toContain('Search docs');
  });
});
