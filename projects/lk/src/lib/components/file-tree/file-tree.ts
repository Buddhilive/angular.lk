import {
  Component,
  computed,
  Directive,
  effect,
  ElementRef,
  inject,
  InjectionToken,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import {
  ChevronRightIcon,
  FileIcon,
  FolderIcon,
  FolderOpenIcon,
  LucideAngularModule,
} from 'lucide-angular';
import { cn } from '../../utils/cn';

export type FileTreeChangeStatus = 'added' | 'modified' | 'deleted' | 'renamed';

export interface LkFileTreeContext {
  readonly selectedPath: () => string | null;
  readonly selectPath: (path: string) => void;
  readonly isExpanded: (path: string) => boolean;
  readonly toggleExpanded: (path: string) => void;
}

export const LK_FILE_TREE_CONTEXT = new InjectionToken<LkFileTreeContext>(
  'LK_FILE_TREE_CONTEXT',
);

const STATUS_BADGE_MAP: Record<FileTreeChangeStatus, { label: string; className: string }> = {
  added: { label: 'A', className: 'text-emerald-600 dark:text-emerald-400' },
  modified: { label: 'M', className: 'text-amber-600 dark:text-amber-400' },
  deleted: { label: 'D', className: 'text-destructive' },
  renamed: { label: 'R', className: 'text-sky-600 dark:text-sky-400' },
};

/**
 * Hierarchical file explorer tree with `role="tree"`, keyboard navigation, selection, and agent diff indicators.
 */
@Component({
  selector: 'lk-file-tree',
  providers: [
    {
      provide: LK_FILE_TREE_CONTEXT,
      useFactory: () => inject(LkFileTree).context,
    },
  ],
  host: {
    'data-slot': 'file-tree',
    role: 'tree',
    '[attr.aria-label]': 'ariaLabel()',
    '[class]': 'hostClass()',
    '(keydown)': 'onKeydown($event)',
  },
  template: `<ng-content />`,
})
export class LkFileTree {
  private readonly hostEl = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly selectedPath = model<string | null>(null);
  readonly defaultExpanded = input<readonly string[]>([]);
  readonly expanded = model<readonly string[] | undefined>(undefined);
  readonly ariaLabel = input<string>('File explorer');
  readonly class = input<string>('');
  readonly pathSelect = output<string>();

  private readonly internalExpanded = signal<Set<string>>(new Set());

  constructor() {
    effect(() => {
      const def = this.defaultExpanded();
      if (def.length > 0 && this.internalExpanded().size === 0) {
        this.internalExpanded.set(new Set(def));
      }
    });
  }

  protected readonly hostClass = computed(() =>
    cn(
      'block rounded-lg border border-border bg-background p-2 font-mono text-xs text-foreground select-none',
      this.class(),
    ),
  );

  private readonly activeExpandedSet = computed(() => {
    const controlled = this.expanded();
    return controlled ? new Set(controlled) : this.internalExpanded();
  });

  readonly context: LkFileTreeContext = {
    selectedPath: () => this.selectedPath(),
    selectPath: (path: string) => {
      this.selectedPath.set(path);
      this.pathSelect.emit(path);
    },
    isExpanded: (path: string) => this.activeExpandedSet().has(path),
    toggleExpanded: (path: string) => {
      const next = new Set(this.activeExpandedSet());
      if (next.has(path)) {
        next.delete(path);
      } else {
        next.add(path);
      }
      if (this.expanded() !== undefined) {
        this.expanded.set(Array.from(next));
      } else {
        this.internalExpanded.set(next);
      }
    },
  };

  protected onKeydown(event: KeyboardEvent): void {
    const target = event.target as HTMLElement | null;
    if (!target || !target.matches('[role="treeitem"]')) return;
    const items = Array.from(
      this.hostEl.nativeElement.querySelectorAll<HTMLElement>('[role="treeitem"]'),
    ).filter((el) => el.offsetParent !== null);

    const idx = items.indexOf(target);
    if (idx < 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      items[Math.min(items.length - 1, idx + 1)]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      items[Math.max(0, idx - 1)]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      items[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      items[items.length - 1]?.focus();
    }
  }
}

@Component({
  selector: 'lk-file-tree-folder',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'file-tree-folder',
    role: 'none',
    class: 'block',
  },
  template: `
    <div
      role="treeitem"
      tabindex="0"
      [attr.aria-expanded]="isExpanded()"
      [attr.aria-selected]="isSelected()"
      [class]="rowClass()"
      (click)="onClick()"
      (keydown.enter)="onClick()"
      (keydown.space)="$event.preventDefault(); onClick()"
      (keydown.arrowRight)="expandIfCollapsed($event)"
      (keydown.arrowLeft)="collapseIfExpanded($event)"
    >
      <lucide-icon
        [img]="ChevronRightIcon"
        class="size-3.5 shrink-0 text-muted-foreground transition-transform duration-150"
        [class.rotate-90]="isExpanded()"
        aria-hidden="true"
      />
      <lucide-icon
        [img]="isExpanded() ? FolderOpenIcon : FolderIcon"
        class="size-3.5 shrink-0 text-muted-foreground"
        aria-hidden="true"
      />
      <span class="min-w-0 flex-1 truncate">{{ name() }}</span>
      <ng-content select="[lkFileTreeActions], lk-file-tree-actions" />
    </div>
    @if (isExpanded()) {
      <div role="group" class="ml-3 border-l border-border pl-2">
        <ng-content />
      </div>
    }
  `,
})
export class LkFileTreeFolder {
  protected readonly ctx = inject(LK_FILE_TREE_CONTEXT);
  protected readonly ChevronRightIcon = ChevronRightIcon;
  protected readonly FolderIcon = FolderIcon;
  protected readonly FolderOpenIcon = FolderOpenIcon;

  readonly path = input.required<string>();
  readonly name = input.required<string>();
  readonly class = input<string>('');

  protected readonly isExpanded = computed(() => this.ctx.isExpanded(this.path()));
  protected readonly isSelected = computed(() => this.ctx.selectedPath() === this.path());

  protected readonly rowClass = computed(() =>
    cn(
      'flex cursor-pointer items-center gap-1.5 rounded-sm px-2 py-1 outline-none transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring',
      this.isSelected() && 'bg-accent text-accent-foreground font-medium',
      this.class(),
    ),
  );

  protected onClick(): void {
    this.ctx.toggleExpanded(this.path());
    this.ctx.selectPath(this.path());
  }

  protected expandIfCollapsed(event: Event): void {
    if (!this.isExpanded()) {
      event.preventDefault();
      event.stopPropagation();
      this.ctx.toggleExpanded(this.path());
    }
  }

  protected collapseIfExpanded(event: Event): void {
    if (this.isExpanded()) {
      event.preventDefault();
      event.stopPropagation();
      this.ctx.toggleExpanded(this.path());
    }
  }
}

@Component({
  selector: 'lk-file-tree-file',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'file-tree-file',
    role: 'none',
    class: 'block',
  },
  template: `
    <div
      role="treeitem"
      tabindex="0"
      [attr.aria-selected]="isSelected()"
      [class]="rowClass()"
      (click)="ctx.selectPath(path())"
      (keydown.enter)="ctx.selectPath(path())"
      (keydown.space)="$event.preventDefault(); ctx.selectPath(path())"
    >
      <span class="inline-flex size-3.5 shrink-0 items-center justify-center">
        <ng-content select="[lkFileTreeIcon], lk-file-tree-icon">
          <lucide-icon [img]="FileIcon" class="size-3.5 text-muted-foreground" aria-hidden="true" />
        </ng-content>
      </span>
      <span class="min-w-0 flex-1 truncate">
        <ng-content>{{ name() }}</ng-content>
      </span>
      @if (statusMeta(); as meta) {
        <span [class]="cn('ml-auto shrink-0 font-semibold', meta.className)">
          {{ meta.label }}
        </span>
      }
      <ng-content select="[lkFileTreeActions], lk-file-tree-actions" />
    </div>
  `,
})
export class LkFileTreeFile {
  protected readonly ctx = inject(LK_FILE_TREE_CONTEXT);
  protected readonly FileIcon = FileIcon;
  protected readonly cn = cn;

  readonly path = input.required<string>();
  readonly name = input<string>('');
  readonly status = input<FileTreeChangeStatus | undefined>(undefined);
  readonly class = input<string>('');

  protected readonly isSelected = computed(() => this.ctx.selectedPath() === this.path());
  protected readonly statusMeta = computed(() => {
    const s = this.status();
    return s ? STATUS_BADGE_MAP[s] : null;
  });

  protected readonly rowClass = computed(() =>
    cn(
      'flex cursor-pointer items-center gap-1.5 rounded-sm px-2 py-1 pl-6 outline-none transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring',
      this.isSelected() && 'bg-accent text-accent-foreground font-medium',
      this.status() === 'deleted' && 'line-through opacity-75',
      this.class(),
    ),
  );
}

@Directive({
  selector: 'lk-file-tree-icon, [lkFileTreeIcon]',
  host: {
    'data-slot': 'file-tree-icon',
    class: 'inline-flex shrink-0 items-center justify-center text-muted-foreground',
  },
})
export class LkFileTreeIcon {}

@Directive({
  selector: 'lk-file-tree-name, [lkFileTreeName]',
  host: {
    'data-slot': 'file-tree-name',
    class: 'min-w-0 flex-1 truncate',
  },
})
export class LkFileTreeName {}

@Directive({
  selector: 'lk-file-tree-actions, [lkFileTreeActions]',
  host: {
    'data-slot': 'file-tree-actions',
    class: 'ml-auto flex shrink-0 items-center gap-1',
    '(click)': '$event.stopPropagation()',
  },
})
export class LkFileTreeActions {}
