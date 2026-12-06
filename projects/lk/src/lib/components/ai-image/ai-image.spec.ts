import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkAiImage, LkAiImageActions, LkAiImageCaption } from './ai-image';

describe('LkAiImage', () => {
  it('constructs safe base64 data URI and renders caption and action slots', async () => {
    @Component({
      imports: [LkAiImage, LkAiImageActions, LkAiImageCaption],
      template: `
        <lk-ai-image base64="AAAA" mediaType="image/png" alt="Generated sunset">
          <div lkAiImageActions><button type="button">Save</button></div>
          <span lkAiImageCaption>1024x1024</span>
        </lk-ai-image>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const img = root.querySelector('img') as HTMLImageElement;
    expect(img.getAttribute('src')).toBe('data:image/png;base64,AAAA');
    expect(img.getAttribute('alt')).toBe('Generated sunset');
    expect(root.textContent).toContain('1024x1024');
  });
});
