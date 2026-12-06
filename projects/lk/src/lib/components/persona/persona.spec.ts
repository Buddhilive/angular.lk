import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkPersona, type PersonaState, type PersonaVariant } from './persona';

describe('LkPersona', () => {
  it('updates data-state, data-variant, and accessible aria-label', async () => {
    @Component({
      imports: [LkPersona],
      template: `<lk-persona [state]="state()" [variant]="variant()" size="lg" />`,
    })
    class Host {
      readonly state = signal<PersonaState>('listening');
      readonly variant = signal<PersonaVariant>('opal');
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const persona = fixture.nativeElement.querySelector('[data-slot="persona"]') as HTMLElement;
    expect(persona.getAttribute('data-state')).toBe('listening');
    expect(persona.getAttribute('data-variant')).toBe('opal');
    expect(persona.getAttribute('aria-label')).toContain('listening');

    fixture.componentInstance.state.set('speaking');
    await fixture.whenStable();
    expect(persona.getAttribute('data-state')).toBe('speaking');
  });
});
