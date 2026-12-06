import { Component, signal } from '@angular/core';
import {
  LkCanvas,
  LkCanvasControls,
  LkCanvasEdge,
  LkCanvasNode,
  LkCanvasNodeContent,
  LkCanvasNodeDescription,
  LkCanvasNodeHeader,
  LkCanvasNodeTitle,
  LkCanvasPanel,
} from 'lk';

@Component({
  selector: 'app-canvas-demo',
  imports: [
    LkCanvas,
    LkCanvasControls,
    LkCanvasPanel,
    LkCanvasNode,
    LkCanvasNodeHeader,
    LkCanvasNodeTitle,
    LkCanvasNodeDescription,
    LkCanvasNodeContent,
    LkCanvasEdge,
  ],
  template: `
    <div class="h-80 w-full max-w-2xl overflow-hidden rounded-xl border border-border">
      <lk-canvas [(zoom)]="zoom" class="size-full">
        <lk-canvas-edge
          [sourceX]="n1x() + 210"
          [sourceY]="n1y() + 52"
          [targetX]="n2x()"
          [targetY]="n2y() + 52"
          [animated]="true"
        />

        <lk-canvas-node nodeId="prompt" [(x)]="n1x" [(y)]="n1y">
          <lk-canvas-node-header>
            <lk-canvas-node-title>User Prompt</lk-canvas-node-title>
            <lk-canvas-node-description>Input trigger</lk-canvas-node-description>
          </lk-canvas-node-header>
          <lk-canvas-node-content class="text-xs text-muted-foreground">
            Drag or focus + Arrow keys to move
          </lk-canvas-node-content>
        </lk-canvas-node>

        <lk-canvas-node nodeId="planner" [(x)]="n2x" [(y)]="n2y">
          <lk-canvas-node-header>
            <lk-canvas-node-title>Agent Planner</lk-canvas-node-title>
            <lk-canvas-node-description>gemini-2.5-pro</lk-canvas-node-description>
          </lk-canvas-node-header>
          <lk-canvas-node-content class="text-xs text-muted-foreground">
            Synthesizes tool & reasoning plan
          </lk-canvas-node-content>
        </lk-canvas-node>

        <lk-canvas-panel position="top-right" class="px-2.5 py-1 text-xs font-mono">
          Zoom {{ (zoom() * 100).toFixed(0) }}%
        </lk-canvas-panel>
        <lk-canvas-controls />
      </lk-canvas>
    </div>
  `,
})
export class CanvasDemoComponent {
  readonly zoom = signal(1);
  readonly n1x = signal(32);
  readonly n1y = signal(72);
  readonly n2x = signal(320);
  readonly n2y = signal(96);
}
