import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkPackageInfo } from './package-info';

describe('LkPackageInfo', () => {
  it('renders package name, version diff, change badge, and description', async () => {
    @Component({
      imports: [LkPackageInfo],
      template: `
        <lk-package-info
          name="@angular/core"
          currentVersion="21.0.0"
          newVersion="22.0.0"
          changeType="major"
          description="Upgrade Angular framework"
        />
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('@angular/core');
    expect(root.textContent).toContain('21.0.0');
    expect(root.textContent).toContain('22.0.0');
    expect(root.textContent).toContain('Major');
  });
});
