import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkButton } from '../button';
import {
  LkButtonGroup,
  LkButtonGroupSeparator,
  LkButtonGroupText,
  type ButtonGroupOrientation,
} from './button-group';

describe('LkButtonGroup', () => {
  it('renders with role="group", horizontal orientation, text addon, and separator', async () => {
    @Component({
      imports: [LkButtonGroup, LkButtonGroupText, LkButtonGroupSeparator, LkButton],
      template: `
        <lk-button-group [orientation]="orientation()">
          <span lkButtonGroupText>Prefix</span>
          <button lkButton variant="outline">One</button>
          <lk-button-group-separator />
          <button lkButton variant="outline">Two</button>
        </lk-button-group>
      `,
    })
    class TestHost {
      readonly orientation = signal<ButtonGroupOrientation>('horizontal');
    }

    const fixture = TestBed.configureTestingModule({
      imports: [TestHost],
    }).createComponent(TestHost);
    await fixture.whenStable();

    const group = fixture.nativeElement.querySelector('lk-button-group') as HTMLElement;
    const sep = fixture.nativeElement.querySelector('lk-button-group-separator') as HTMLElement;
    const text = fixture.nativeElement.querySelector('[lkButtonGroupText]') as HTMLElement;

    expect(group.getAttribute('role')).toBe('group');
    expect(group.getAttribute('data-slot')).toBe('button-group');
    expect(group.getAttribute('data-orientation')).toBe('horizontal');
    expect(sep.getAttribute('data-slot')).toBe('button-group-separator');
    expect(sep.getAttribute('data-orientation')).toBe('vertical');
    expect(text.className).toContain('bg-muted');

    fixture.componentInstance.orientation.set('vertical');
    await fixture.whenStable();

    expect(group.getAttribute('data-orientation')).toBe('vertical');
    expect(group.className).toContain('flex-col');
  });
});
