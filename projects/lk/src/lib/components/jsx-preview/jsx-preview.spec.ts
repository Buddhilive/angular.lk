import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  healStreamingMarkup,
  LkJsxPreview,
  LkJsxPreviewContent,
  LkJsxPreviewError,
} from './jsx-preview';

describe('LkJsxPreview', () => {
  it('heals incomplete streaming JSX tags and normalizes className', () => {
    expect(healStreamingMarkup('<div className="p-2"><span>Hello', true)).toBe(
      '<div class="p-2"><span>Hello</span></div>',
    );
  });

  it('sanitizes dangerous <script> markup and surfaces error boundary', async () => {
    @Component({
      imports: [LkJsxPreview, LkJsxPreviewContent, LkJsxPreviewError],
      template: `
        <lk-jsx-preview [jsx]="jsx()" [isStreaming]="false">
          <lk-jsx-preview-content />
          <lk-jsx-preview-error />
        </lk-jsx-preview>
      `,
    })
    class Host {
      readonly jsx = signal('<div className="card">Safe preview</div>');
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Safe preview');

    fixture.componentInstance.jsx.set('<div>Bad</div><script>alert(1)</script>');
    await fixture.whenStable();
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Disallowed');
  });
});
