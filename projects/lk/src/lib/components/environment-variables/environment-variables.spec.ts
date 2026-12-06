import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkEnvironmentVariable,
  LkEnvironmentVariables,
  LkEnvironmentVariablesContent,
  LkEnvironmentVariablesHeader,
  LkEnvironmentVariablesTitle,
  LkEnvironmentVariablesToggle,
} from './environment-variables';

describe('LkEnvironmentVariables', () => {
  it('masks secret values by default and reveals them when toggled', async () => {
    @Component({
      imports: [
        LkEnvironmentVariables,
        LkEnvironmentVariablesHeader,
        LkEnvironmentVariablesTitle,
        LkEnvironmentVariablesToggle,
        LkEnvironmentVariablesContent,
        LkEnvironmentVariable,
      ],
      template: `
        <lk-environment-variables [(showValues)]="show">
          <lk-environment-variables-header>
            <lk-environment-variables-title>.env</lk-environment-variables-title>
            <button lkEnvironmentVariablesToggle></button>
          </lk-environment-variables-header>
          <lk-environment-variables-content>
            <lk-environment-variable name="OPENAI_API_KEY" value="sk-secret-1234" />
          </lk-environment-variables-content>
        </lk-environment-variables>
      `,
    })
    class Host {
      readonly show = signal(false);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).not.toContain('sk-secret-1234');
    expect(root.textContent).toContain('••••••••');

    const toggle = root.querySelector('[data-slot="environment-variables-toggle"]') as HTMLButtonElement;
    toggle.click();
    await fixture.whenStable();
    expect(root.textContent).toContain('sk-secret-1234');
  });
});
