import { isPlatformBrowser } from '@angular/common';
import {
  booleanAttribute,
  Component,
  computed,
  DestroyRef,
  Directive,
  inject,
  InjectionToken,
  input,
  model,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import {
  CheckIcon,
  CopyIcon,
  GitCommitHorizontalIcon,
  LucideAngularModule,
} from 'lucide-angular';
import { cn } from '../../utils/cn';
import { buttonVariants } from '../button';
import { LK_COLLAPSIBLE, LkCollapsibleContent } from '../collapsible';

export type CommitFileChangeStatus = 'added' | 'modified' | 'deleted' | 'renamed';

export interface LkCommitContext {
  readonly hash: () => string;
  readonly open: () => boolean;
}

export const LK_COMMIT_CONTEXT = new InjectionToken<LkCommitContext>('LK_COMMIT_CONTEXT');

const FILE_STATUS_STYLES: Record<CommitFileChangeStatus, { label: string; className: string }> = {
  added: { label: 'A', className: 'text-emerald-600 dark:text-emerald-400' },
  modified: { label: 'M', className: 'text-amber-600 dark:text-amber-400' },
  deleted: { label: 'D', className: 'text-destructive' },
  renamed: { label: 'R', className: 'text-sky-600 dark:text-sky-400' },
};

/**
 * Git commit summary card with collapsible changed file diffs and copyable commit hash.
 */
@Component({
  selector: 'lk-commit',
  providers: [
    { provide: LK_COLLAPSIBLE, useExisting: LkCommit },
    {
      provide: LK_COMMIT_CONTEXT,
      useFactory: () => inject(LkCommit).context,
    },
  ],
  host: {
    'data-slot': 'commit',
    '[attr.data-state]': 'open() ? "open" : "closed"',
    '[class]': 'hostClass()',
  },
  template: `<ng-content />`,
})
export class LkCommit {
  readonly hash = input<string>('');
  readonly open = model<boolean>(false);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn(
      'block w-full overflow-hidden rounded-lg border border-border bg-card text-card-foreground',
      this.class(),
    ),
  );

  readonly context: LkCommitContext = {
    hash: () => this.hash(),
    open: () => this.open(),
  };

  toggle(): void {
    if (this.disabled()) return;
    this.open.update((prev) => !prev);
  }
}

@Component({
  selector: 'lk-commit-header',
  host: {
    'data-slot': 'commit-header',
    '[class]': 'hostClass()',
  },
  template: `
    <button
      type="button"
      class="flex min-w-0 flex-1 items-center gap-3 text-left"
      [attr.aria-expanded]="collapsible.open()"
      [attr.data-state]="collapsible.open() ? 'open' : 'closed'"
      (click)="collapsible.toggle()"
    >
      <ng-content />
    </button>
    <ng-content select="[lkCommitActions], lk-commit-actions" />
  `,
})
export class LkCommitHeader {
  protected readonly collapsible = inject(LK_COLLAPSIBLE);
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('flex items-center justify-between gap-3 px-4 py-3 hover:bg-muted/30', this.class()),
  );
}

@Component({
  selector: 'lk-commit-hash',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'commit-hash',
    '[class]': 'hostClass()',
  },
  template: `
    <lucide-icon [img]="GitCommitHorizontalIcon" class="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
    <span><ng-content>{{ shortHash() }}</ng-content></span>
  `,
})
export class LkCommitHash {
  protected readonly ctx = inject(LK_COMMIT_CONTEXT);
  protected readonly GitCommitHorizontalIcon = GitCommitHorizontalIcon;
  readonly class = input<string>('');

  protected readonly shortHash = computed(() => this.ctx.hash().slice(0, 7));
  protected readonly hostClass = computed(() =>
    cn(
      'inline-flex shrink-0 items-center gap-1 rounded-sm bg-muted px-1.5 py-0.5 font-mono text-xs text-muted-foreground',
      this.class(),
    ),
  );
}

@Directive({
  selector: 'lk-commit-message, [lkCommitMessage]',
  host: {
    'data-slot': 'commit-message',
    '[class]': 'hostClass()',
  },
})
export class LkCommitMessage {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('min-w-0 truncate text-sm font-medium text-foreground', this.class()),
  );
}

@Directive({
  selector: 'lk-commit-metadata, [lkCommitMetadata]',
  host: {
    'data-slot': 'commit-metadata',
    '[class]': 'hostClass()',
  },
})
export class LkCommitMetadata {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('flex flex-wrap items-center gap-2 text-xs text-muted-foreground', this.class()),
  );
}

@Directive({
  selector: 'lk-commit-author, [lkCommitAuthor]',
  host: {
    'data-slot': 'commit-author',
    '[class]': 'hostClass()',
  },
})
export class LkCommitAuthor {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() => cn('font-medium text-foreground', this.class()));
}

@Directive({
  selector: 'lk-commit-timestamp, [lkCommitTimestamp]',
  host: {
    'data-slot': 'commit-timestamp',
    '[class]': 'hostClass()',
  },
})
export class LkCommitTimestamp {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() => cn('text-muted-foreground', this.class()));
}

@Directive({
  selector: 'lk-commit-actions, [lkCommitActions]',
  host: {
    'data-slot': 'commit-actions',
    '[class]': 'hostClass()',
    '(click)': '$event.stopPropagation()',
  },
})
export class LkCommitActions {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('flex shrink-0 items-center gap-1', this.class()),
  );
}

@Component({
  selector: 'button[lkCommitCopyButton], lk-commit-copy-button',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'commit-copy-button',
    type: 'button',
    '[attr.aria-label]': 'copied() ? "Copied commit hash" : "Copy commit hash"',
    '[class]': 'hostClass()',
    '(click)': 'copy()',
  },
  template: `<lucide-icon [img]="copied() ? CheckIcon : CopyIcon" class="size-3.5" aria-hidden="true" />`,
})
export class LkCommitCopyButton {
  protected readonly ctx = inject(LK_COMMIT_CONTEXT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly destroyRef = inject(DestroyRef);

  protected readonly CopyIcon = CopyIcon;
  protected readonly CheckIcon = CheckIcon;

  readonly hash = input<string | undefined>(undefined);
  readonly class = input<string>('');
  readonly copied = signal(false);
  private timer: ReturnType<typeof setTimeout> | null = null;

  protected readonly hostClass = computed(() =>
    cn(buttonVariants({ variant: 'ghost', size: 'icon-xs' }), this.class()),
  );

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.timer !== null) clearTimeout(this.timer);
    });
  }

  protected async copy(): Promise<void> {
    if (!this.isBrowser) return;
    const value = this.hash() ?? this.ctx.hash();
    try {
      await navigator.clipboard?.writeText(value);
    } catch {
      // ignore
    }
    this.copied.set(true);
    if (this.timer !== null) clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.copied.set(false);
      this.timer = null;
    }, 2000);
  }
}

@Component({
  selector: 'lk-commit-content',
  imports: [LkCollapsibleContent],
  template: `
    <lk-collapsible-content>
      <div [class]="contentClass()">
        <ng-content />
      </div>
    </lk-collapsible-content>
  `,
})
export class LkCommitContent {
  readonly class = input<string>('');
  protected readonly contentClass = computed(() =>
    cn('border-t border-border bg-muted/20 px-4 py-3', this.class()),
  );
}

@Directive({
  selector: 'lk-commit-files, [lkCommitFiles]',
  host: {
    'data-slot': 'commit-files',
    '[class]': 'hostClass()',
  },
})
export class LkCommitFiles {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() => cn('block space-y-1.5', this.class()));
}

@Directive({
  selector: 'lk-commit-file, [lkCommitFile]',
  host: {
    'data-slot': 'commit-file',
    '[class]': 'hostClass()',
  },
})
export class LkCommitFile {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('flex items-center justify-between gap-2 rounded-xs px-2 py-1 font-mono text-xs', this.class()),
  );
}

@Component({
  selector: 'lk-commit-file-status',
  host: {
    'data-slot': 'commit-file-status',
    '[class]': 'hostClass()',
  },
  template: `{{ meta().label }}`,
})
export class LkCommitFileStatus {
  readonly status = input.required<CommitFileChangeStatus>();
  readonly class = input<string>('');

  protected readonly meta = computed(() => FILE_STATUS_STYLES[this.status()]);
  protected readonly hostClass = computed(() =>
    cn('w-4 shrink-0 text-center font-semibold', this.meta().className, this.class()),
  );
}

@Directive({
  selector: 'lk-commit-file-path, [lkCommitFilePath]',
  host: {
    'data-slot': 'commit-file-path',
    '[class]': 'hostClass()',
  },
})
export class LkCommitFilePath {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('min-w-0 flex-1 truncate text-foreground', this.class()),
  );
}

@Component({
  selector: 'lk-commit-file-changes',
  host: {
    'data-slot': 'commit-file-changes',
    '[class]': 'hostClass()',
  },
  template: `
    @if (additions() > 0) {
      <span class="text-emerald-600 dark:text-emerald-400">+{{ additions() }}</span>
    }
    @if (deletions() > 0) {
      <span class="text-destructive">-{{ deletions() }}</span>
    }
  `,
})
export class LkCommitFileChanges {
  readonly additions = input<number>(0);
  readonly deletions = input<number>(0);
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('flex shrink-0 items-center gap-1.5 font-mono text-xs tabular-nums', this.class()),
  );
}
