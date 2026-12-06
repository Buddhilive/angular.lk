import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkSpeechInput } from './speech-input';

describe('LkSpeechInput', () => {
  it('renders accessible voice button and degrades gracefully when speech APIs are unavailable', async () => {
    @Component({
      imports: [LkSpeechInput],
      template: `<lk-speech-input lang="en-US" />`,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const btn = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(btn).toBeTruthy();
    expect(btn.getAttribute('aria-label')).toContain('voice');
  });
});
