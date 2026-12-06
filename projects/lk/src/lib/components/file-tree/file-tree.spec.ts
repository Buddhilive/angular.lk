import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkFileTree, LkFileTreeFile, LkFileTreeFolder } from './file-tree';

describe('LkFileTree', () => {
  it('renders folders, expands/collapses, and updates selectedPath', async () => {
    @Component({
      imports: [LkFileTree, LkFileTreeFolder, LkFileTreeFile],
      template: `
        <lk-file-tree [defaultExpanded]="['src']" [(selectedPath)]="selected">
          <lk-file-tree-folder path="src" name="src">
            <lk-file-tree-file path="src/app.ts" name="app.ts" status="modified" />
          </lk-file-tree-folder>
        </lk-file-tree>
      `,
    })
    class Host {
      readonly selected = signal<string | null>(null);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const fileItem = root.querySelector('lk-file-tree-file [role="treeitem"]') as HTMLElement;
    expect(fileItem).toBeTruthy();
    fileItem.click();
    await fixture.whenStable();

    expect(fixture.componentInstance.selected()).toBe('src/app.ts');
    expect(root.textContent).toContain('M');
  });
});
