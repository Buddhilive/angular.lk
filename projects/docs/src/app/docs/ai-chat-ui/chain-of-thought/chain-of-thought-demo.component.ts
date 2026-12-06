import { Component } from '@angular/core';
import {
  LkChainOfThought,
  LkChainOfThoughtContent,
  LkChainOfThoughtHeader,
  LkChainOfThoughtSearchResult,
  LkChainOfThoughtSearchResults,
  LkChainOfThoughtStep,
} from 'lk';

@Component({
  selector: 'app-chain-of-thought-demo',
  imports: [
    LkChainOfThought,
    LkChainOfThoughtHeader,
    LkChainOfThoughtContent,
    LkChainOfThoughtStep,
    LkChainOfThoughtSearchResults,
    LkChainOfThoughtSearchResult,
  ],
  template: `
    <div class="w-full max-w-xl">
      <lk-chain-of-thought [open]="true">
        <lk-chain-of-thought-header>Chain of thought (3 steps)</lk-chain-of-thought-header>
        <lk-chain-of-thought-content>
          <lk-chain-of-thought-step
            label="Search design tokens"
            status="complete"
            description="Located semantic oklch palettes and typography rules."
          >
            <lk-chain-of-thought-search-results>
              <span lkChainOfThoughtSearchResult>tokens.css</span>
              <span lkChainOfThoughtSearchResult>DESIGN.md</span>
              <span lkChainOfThoughtSearchResult>presets.css</span>
            </lk-chain-of-thought-search-results>
          </lk-chain-of-thought-step>
          <lk-chain-of-thought-step
            label="Cross-check Shadcn AI Elements spec"
            status="complete"
            description="Mapped 42 component contracts to Angular 22 signals."
          />
          <lk-chain-of-thought-step
            label="Verify Vitest suite & NgDoc build"
            status="active"
            description="Confirming zero warnings across all workspace targets."
          />
        </lk-chain-of-thought-content>
      </lk-chain-of-thought>
    </div>
  `,
})
export class ChainOfThoughtDemoComponent {}
