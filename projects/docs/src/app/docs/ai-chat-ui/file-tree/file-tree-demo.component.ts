import { Component, signal } from '@angular/core';
import { LkFileTree, LkFileTreeFile, LkFileTreeFolder } from 'lk';

@Component({
  selector: 'app-file-tree-demo',
  imports: [LkFileTree, LkFileTreeFolder, LkFileTreeFile],
  template: `
    <div class="flex w-full max-w-md flex-col gap-3">
      <lk-file-tree [defaultExpanded]="['projects', 'projects/lk']" [(selectedPath)]="selected">
        <lk-file-tree-folder path="projects" name="projects">
          <lk-file-tree-folder path="projects/lk" name="lk">
            <lk-file-tree-file path="projects/lk/src/public-api.ts" name="public-api.ts" status="modified" />
            <lk-file-tree-file path="projects/lk/src/lib/components/shimmer/shimmer.ts" name="shimmer.ts" status="added" />
            <lk-file-tree-file path="projects/lk/src/lib/components/legacy.ts" name="legacy.ts" status="deleted" />
          </lk-file-tree-folder>
        </lk-file-tree-folder>
        <lk-file-tree-file path="package.json" name="package.json" />
      </lk-file-tree>
      <p class="text-xs text-muted-foreground">
        Selected path: <span class="font-mono text-foreground">{{ selected() }}</span>
      </p>
    </div>
  `,
})
export class FileTreeDemoComponent {
  readonly selected = signal<string | null>('projects/lk/src/public-api.ts');
}
