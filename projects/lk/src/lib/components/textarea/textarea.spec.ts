import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { LkTextarea } from './textarea';

describe('LkTextarea', () => {
  it('applies data-slot, invalid state, and merges classes', async () => {
    @Component({
      imports: [LkTextarea],
      template: `<textarea lkTextarea [invalid]="true" class="min-h-24"></textarea>`,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const ta = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
    expect(ta.getAttribute('data-slot')).toBe('textarea');
    expect(ta.getAttribute('aria-invalid')).toBe('true');
    expect(ta.className).toContain('min-h-24');
  });

  it('supports Reactive Forms and Signal Forms', async () => {
    @Component({
      imports: [LkTextarea, ReactiveFormsModule, FormField],
      template: `
        <textarea lkTextarea [formControl]="reactiveCtrl" class="reactive"></textarea>
        <textarea lkTextarea [formField]="sf.bio" class="signal"></textarea>
      `,
    })
    class Host {
      readonly reactiveCtrl = new FormControl('hello');
      readonly model = signal({ bio: 'world' });
      readonly sf = form(this.model);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const reactiveTa = fixture.nativeElement.querySelector('textarea.reactive') as HTMLTextAreaElement;
    const signalTa = fixture.nativeElement.querySelector('textarea.signal') as HTMLTextAreaElement;

    expect(reactiveTa.value).toBe('hello');
    expect(signalTa.value).toBe('world');

    signalTa.value = 'updated bio';
    signalTa.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(fixture.componentInstance.model().bio).toBe('updated bio');
  });
});
