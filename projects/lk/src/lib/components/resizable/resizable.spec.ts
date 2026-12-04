import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkResizableHandle,
  LkResizablePanel,
  LkResizablePanelGroup,
} from './resizable';

describe('LkResizable', () => {
  it('initializes panel sizes and resizes via keyboard ArrowRight/ArrowLeft within bounds', () => {
    @Component({
      imports: [LkResizablePanelGroup, LkResizablePanel, LkResizableHandle],
      template: `
        <lk-resizable-panel-group direction="horizontal" class="w-[500px]">
          <lk-resizable-panel [defaultSize]="50" [minSize]="20" [maxSize]="80">
            Left
          </lk-resizable-panel>
          <lk-resizable-handle [withHandle]="true" />
          <lk-resizable-panel [defaultSize]="50" [minSize]="20" [maxSize]="80">
            Right
          </lk-resizable-panel>
        </lk-resizable-panel-group>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    fixture.detectChanges();

    const panels = Array.from(
      fixture.nativeElement.querySelectorAll('[data-slot="resizable-panel"]'),
    ) as HTMLElement[];
    const handle = fixture.nativeElement.querySelector(
      '[data-slot="resizable-handle"]',
    ) as HTMLElement;

    expect(panels[0].style.flexBasis).toBe('50%');
    expect(panels[1].style.flexBasis).toBe('50%');
    expect(handle.getAttribute('role')).toBe('separator');
    expect(handle.getAttribute('aria-valuenow')).toBe('50');

    handle.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'ArrowRight', shiftKey: true, bubbles: true }),
    );
    fixture.detectChanges();

    expect(panels[0].style.flexBasis).toBe('60%');
    expect(panels[1].style.flexBasis).toBe('40%');
    expect(handle.getAttribute('aria-valuenow')).toBe('60');

    // Home clamps to minSize=20
    handle.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    fixture.detectChanges();

    expect(panels[0].style.flexBasis).toBe('20%');
    expect(panels[1].style.flexBasis).toBe('80%');
  });
});
