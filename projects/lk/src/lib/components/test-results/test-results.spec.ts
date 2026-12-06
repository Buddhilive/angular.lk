import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkTestResults,
  LkTestResultsContent,
  LkTestResultsDuration,
  LkTestResultsError,
  LkTestResultsHeader,
  LkTestResultsProgress,
  LkTestResultsSummary,
  LkTestResultsSuite,
  LkTestResultsTest,
} from './test-results';

describe('LkTestResults', () => {
  it('renders test summary, progress bar, suite tree, and failure details', async () => {
    @Component({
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
        <lk-test-results [summary]="{ passed: 2, failed: 1, skipped: 0, total: 3, duration: 145 }">
          <lk-test-results-header>
            <lk-test-results-summary />
            <lk-test-results-duration />
          </lk-test-results-header>
          <lk-test-results-progress />
          <lk-test-results-content>
            <lk-test-results-suite name="button.spec.ts" status="failed">
              <lk-test-results-test name="renders primary variant" status="passed" [duration]="12" />
              <lk-test-results-test name="handles disabled link" status="failed">
                <lk-test-results-error message="Expected true to be false" />
              </lk-test-results-test>
            </lk-test-results-suite>
          </lk-test-results-content>
        </lk-test-results>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('2 passed');
    expect(root.textContent).toContain('1 failed');
    expect(root.textContent).toContain('145ms');
    expect(root.textContent).toContain('Expected true to be false');
  });
});
