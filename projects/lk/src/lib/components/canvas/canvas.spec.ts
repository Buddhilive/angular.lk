import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkCanvas,
  LkCanvasControls,
  LkCanvasEdge,
  LkCanvasNode,
  LkCanvasNodeContent,
  LkCanvasNodeHeader,
  LkCanvasNodeTitle,
  LkCanvasPanel,
} from './canvas';

describe('LkCanvas', () => {
  it('zooms via controls and moves nodes via keyboard arrow nudging', async () => {
    @Component({
      imports: [
        LkCanvas,
        LkCanvasControls,
        LkCanvasPanel,
        LkCanvasNode,
        LkCanvasNodeHeader,
        LkCanvasNodeTitle,
        LkCanvasNodeContent,
        LkCanvasEdge,
      ],
      template: `
        <lk-canvas [(zoom)]="zoom">
          <lk-canvas-edge [sourceX]="260" [sourceY]="80" [targetX]="360" [targetY]="80" [animated]="true" />
          <lk-canvas-node nodeId="n1" [(x)]="nodeX" [(y)]="nodeY">
            <lk-canvas-node-header>
              <lk-canvas-node-title>Prompt Node</lk-canvas-node-title>
            </lk-canvas-node-header>
            <lk-canvas-node-content>Generate draft</lk-canvas-node-content>
          </lk-canvas-node>
          <lk-canvas-panel position="top-right">Workflow</lk-canvas-panel>
          <lk-canvas-controls />
        </lk-canvas>
      `,
    })
    class Host {
      readonly zoom = signal(1);
      readonly nodeX = signal(40);
      readonly nodeY = signal(40);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const zoomInBtn = root.querySelector('button[aria-label="Zoom in"]') as HTMLButtonElement;
    zoomInBtn.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.zoom()).toBeGreaterThan(1);

    const node = root.querySelector('[data-slot="canvas-node"]') as HTMLElement;
    node.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await fixture.whenStable();
    expect(fixture.componentInstance.nodeX()).toBe(50);
  });
});
