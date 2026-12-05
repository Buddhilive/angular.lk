import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkLabel } from './label';

describe('LkLabel', () => {
  it('attaches data-slot="label" and preserves native for association', async () => {
    @Component({
      imports: [LkLabel],
      template: `
        <label lkLabel for="email-input" class="text-primary">Email</label>
        <input id="email-input" type="email" />
      `,
    })
    class TestHost {}

    const fixture = TestBed.configureTestingModule({
      imports: [TestHost],
    }).createComponent(TestHost);
    await fixture.whenStable();

    const label = fixture.nativeElement.querySelector('label') as HTMLLabelElement;
    expect(label.getAttribute('data-slot')).toBe('label');
    expect(label.getAttribute('for')).toBe('email-input');
    expect(label.className).toContain('select-none');
    expect(label.className).toContain('text-primary');
  });
});
