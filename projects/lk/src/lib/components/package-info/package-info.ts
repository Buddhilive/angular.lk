import { Component, computed, Directive, forwardRef, inject, InjectionToken, input } from '@angular/core';
import { ArrowRightIcon, LucideAngularModule, PackageIcon } from 'lucide-angular';
import { cn } from '../../utils/cn';

export type PackageChangeType = 'major' | 'minor' | 'patch' | 'added' | 'removed';

export interface PackageDependencyItem {
  readonly name: string;
  readonly version: string;
}

export interface LkPackageInfoContext {
  readonly name: () => string;
  readonly currentVersion: () => string | undefined;
  readonly newVersion: () => string | undefined;
  readonly changeType: () => PackageChangeType | undefined;
  readonly description: () => string | undefined;
}

export const LK_PACKAGE_INFO_CONTEXT = new InjectionToken<LkPackageInfoContext>(
  'LK_PACKAGE_INFO_CONTEXT',
);

const CHANGE_BADGE_MAP: Record<PackageChangeType, { label: string; className: string }> = {
  major: {
    label: 'Major',
    className: 'border-destructive/30 bg-destructive/15 text-destructive',
  },
  minor: {
    label: 'Minor',
    className: 'border-sky-500/30 bg-sky-500/15 text-sky-700 dark:text-sky-300',
  },
  patch: {
    label: 'Patch',
    className: 'border-emerald-500/30 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
  },
  added: {
    label: 'Added',
    className: 'border-emerald-500/30 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
  },
  removed: {
    label: 'Removed',
    className: 'border-destructive/30 bg-destructive/15 text-destructive',
  },
};

/**
 * Dependency upgrade and package version diff card for AI-generated dependency plans.
 */
@Component({
  selector: 'lk-package-info',
  imports: [
    forwardRef(() => LkPackageInfoHeader),
    forwardRef(() => LkPackageInfoName),
    forwardRef(() => LkPackageInfoChangeType),
    forwardRef(() => LkPackageInfoVersion),
    forwardRef(() => LkPackageInfoContent),
    forwardRef(() => LkPackageInfoDescription),
  ],
  providers: [
    {
      provide: LK_PACKAGE_INFO_CONTEXT,
      useFactory: () => inject(LkPackageInfo).context,
    },
  ],
  host: {
    'data-slot': 'package-info',
    '[class]': 'hostClass()',
  },
  template: `
    <ng-content>
      <lk-package-info-header>
        <div class="flex items-center justify-between gap-2">
          <lk-package-info-name />
          <lk-package-info-change-type />
        </div>
        <lk-package-info-version />
      </lk-package-info-header>
      @if (description()) {
        <lk-package-info-content>
          <lk-package-info-description />
        </lk-package-info-content>
      }
    </ng-content>
  `,
})
export class LkPackageInfo {
  readonly name = input.required<string>();
  readonly currentVersion = input<string | undefined>(undefined);
  readonly newVersion = input<string | undefined>(undefined);
  readonly changeType = input<PackageChangeType | undefined>(undefined);
  readonly description = input<string | undefined>(undefined);
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn(
      'block w-full overflow-hidden rounded-lg border border-border bg-card text-card-foreground',
      this.class(),
    ),
  );

  readonly context: LkPackageInfoContext = {
    name: () => this.name(),
    currentVersion: () => this.currentVersion(),
    newVersion: () => this.newVersion(),
    changeType: () => this.changeType(),
    description: () => this.description(),
  };
}

@Directive({
  selector: 'lk-package-info-header, [lkPackageInfoHeader]',
  host: {
    'data-slot': 'package-info-header',
    '[class]': 'hostClass()',
  },
})
export class LkPackageInfoHeader {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('block space-y-1.5 px-4 py-3', this.class()),
  );
}

@Component({
  selector: 'lk-package-info-name',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'package-info-name',
    '[class]': 'hostClass()',
  },
  template: `
    <lucide-icon [img]="PackageIcon" class="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
    <span class="truncate font-mono text-sm font-semibold text-foreground">
      <ng-content>{{ ctx.name() }}</ng-content>
    </span>
  `,
})
export class LkPackageInfoName {
  protected readonly ctx = inject(LK_PACKAGE_INFO_CONTEXT);
  protected readonly PackageIcon = PackageIcon;
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('inline-flex min-w-0 items-center gap-2', this.class()),
  );
}

@Component({
  selector: 'lk-package-info-change-type',
  host: {
    'data-slot': 'package-info-change-type',
    class: 'inline-flex shrink-0',
  },
  template: `
    @if (badgeMeta(); as meta) {
      <span [class]="cn('inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium', meta.className)">
        {{ meta.label }}
      </span>
    }
  `,
})
export class LkPackageInfoChangeType {
  protected readonly ctx = inject(LK_PACKAGE_INFO_CONTEXT);
  protected readonly cn = cn;
  readonly changeType = input<PackageChangeType | undefined>(undefined);

  protected readonly badgeMeta = computed(() => {
    const t = this.changeType() ?? this.ctx.changeType();
    return t ? CHANGE_BADGE_MAP[t] : null;
  });
}

@Component({
  selector: 'lk-package-info-version',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'package-info-version',
    '[class]': 'hostClass()',
  },
  template: `
    @if (ctx.currentVersion()) {
      <span class="font-mono text-xs text-muted-foreground">{{ ctx.currentVersion() }}</span>
    }
    @if (ctx.currentVersion() && ctx.newVersion()) {
      <lucide-icon [img]="ArrowRightIcon" class="size-3 text-muted-foreground" aria-hidden="true" />
    }
    @if (ctx.newVersion()) {
      <span class="font-mono text-xs font-medium text-foreground">{{ ctx.newVersion() }}</span>
    }
  `,
})
export class LkPackageInfoVersion {
  protected readonly ctx = inject(LK_PACKAGE_INFO_CONTEXT);
  protected readonly ArrowRightIcon = ArrowRightIcon;
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('flex items-center gap-1.5', this.class()),
  );
}

@Directive({
  selector: 'lk-package-info-content, [lkPackageInfoContent]',
  host: {
    'data-slot': 'package-info-content',
    '[class]': 'hostClass()',
  },
})
export class LkPackageInfoContent {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('block space-y-2 border-t border-border px-4 py-3', this.class()),
  );
}

@Component({
  selector: 'lk-package-info-description',
  host: {
    'data-slot': 'package-info-description',
    '[class]': 'hostClass()',
  },
  template: `<ng-content>{{ ctx.description() }}</ng-content>`,
})
export class LkPackageInfoDescription {
  protected readonly ctx = inject(LK_PACKAGE_INFO_CONTEXT);
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('block text-xs leading-relaxed text-muted-foreground', this.class()),
  );
}

@Component({
  selector: 'lk-package-info-dependencies',
  host: {
    'data-slot': 'package-info-dependencies',
    '[class]': 'hostClass()',
  },
  template: `
    <div class="mb-1.5 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
      Dependencies
    </div>
    <div class="space-y-1">
      <ng-content />
    </div>
  `,
})
export class LkPackageInfoDependencies {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() => cn('block pt-1', this.class()));
}

@Component({
  selector: 'lk-package-info-dependency',
  host: {
    'data-slot': 'package-info-dependency',
    '[class]': 'hostClass()',
  },
  template: `
    <span class="font-mono text-foreground">{{ name() }}</span>
    <span class="font-mono text-muted-foreground">{{ version() }}</span>
  `,
})
export class LkPackageInfoDependency {
  readonly name = input.required<string>();
  readonly version = input.required<string>();
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('flex items-center justify-between gap-2 text-xs', this.class()),
  );
}
