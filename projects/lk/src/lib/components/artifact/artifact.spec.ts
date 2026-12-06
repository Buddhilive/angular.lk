import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkArtifact,
  LkArtifactAction,
  LkArtifactActions,
  LkArtifactClose,
  LkArtifactContent,
  LkArtifactDescription,
  LkArtifactHeader,
  LkArtifactTitle,
} from './artifact';

describe('LkArtifact', () => {
  it('renders artifact header, description, actions, and close output', async () => {
    @Component({
      imports: [
        LkArtifact,
        LkArtifactHeader,
        LkArtifactTitle,
        LkArtifactDescription,
        LkArtifactActions,
        LkArtifactAction,
        LkArtifactClose,
        LkArtifactContent,
      ],
      template: `
        <lk-artifact>
          <lk-artifact-header>
            <div>
              <lk-artifact-title>Generated Dashboard</lk-artifact-title>
              <lk-artifact-description>Angular 22 component</lk-artifact-description>
            </div>
            <lk-artifact-actions>
              <button lkArtifactAction tooltip="Download">DL</button>
              <button lkArtifactClose (closed)="closed = true"></button>
            </lk-artifact-actions>
          </lk-artifact-header>
          <lk-artifact-content>Artifact body</lk-artifact-content>
        </lk-artifact>
      `,
    })
    class Host {
      closed = false;
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Generated Dashboard');
    expect(root.textContent).toContain('Artifact body');
    (root.querySelector('[data-slot="artifact-close"]') as HTMLButtonElement).click();
    expect(fixture.componentInstance.closed).toBe(true);
  });
});
