import { Component } from '@angular/core';
import {
  LkTestResults,
  LkTestResultsContent,
  LkTestResultsDuration,
  LkTestResultsError,
  LkTestResultsHeader,
  LkTestResultsProgress,
  LkTestResultsSuite,
  LkTestResultsSummary,
  LkTestResultsTest,
} from 'lk';

@Component({
  selector: 'app-test-results-demo',
  imports: [
    LkTestResults,
    LkTestResultsHeader,
    LkTestResultsSummary,
    LkTestResultsDuration,
    LkTestResultsProgress,
    LkTestResultsContent,
    LkTestResultsSuite,
    LkTestResultsTest,
    LkTestResultsError,
  ],
  template: `
    <div class="w-full max-w-xl">
      <lk-test-results [summary]="{ passed: 4, failed: 1, skipped: 1, total: 6, duration: 284 }">
        <lk-test-results-header>
          <lk-test-results-summary />
          <lk-test-results-duration />
        </lk-test-results-header>
        <lk-test-results-progress />
        <lk-test-results-content>
          <lk-test-results-suite name="ai-elements/prompt-input.spec.ts" status="passed" [open]="true">
            <lk-test-results-test name="submits text via Enter key" status="passed" [duration]="18" />
            <lk-test-results-test name="validates max file size" status="passed" [duration]="11" />
            <lk-test-results-test name="handles pasted clipboard image" status="skipped" />
          </lk-test-results-suite>
          <lk-test-results-suite name="ai-elements/jsx-preview.spec.ts" status="failed" [open]="true">
            <lk-test-results-test name="heals unclosed streaming tags" status="passed" [duration]="9" />
            <lk-test-results-test name="blocks inline event attributes" status="failed" [duration]="22">
              <lk-test-results-error
                message="Expected sanitized DOM attribute onclick to be stripped"
                stack="at jsx-preview.spec.ts:39:5"
              />
            </lk-test-results-test>
          </lk-test-results-suite>
        </lk-test-results-content>
      </lk-test-results>
    </div>
  `,
})
export class TestResultsDemoComponent {}
