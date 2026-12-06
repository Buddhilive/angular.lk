import {
  booleanAttribute,
  Component,
  computed,
  Directive,
  inject,
  input,
  output,
} from '@angular/core';
import { BookmarkIcon, LucideAngularModule } from 'lucide-angular';
import { cn } from '../../utils/cn';
import { buttonVariants, type ButtonSize, type ButtonVariant } from '../button';

/**
 * Horizontal conversation checkpoint divider allowing users to restore prior dialogue state.
 */
@Component({
  selector: 'lk-checkpoint',
  host: {
    'data-slot': 'checkpoint',
    '[attr.data-restored]': 'restored() ? "true" : "false"',
    '[class]': 'hostClass()',
  },
  template: `
    <ng-content />
    <span class="h-px flex-1 bg-border" aria-hidden="true"></span>
  `,
})
export class LkCheckpoint {
  readonly restored = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn('flex w-full items-center gap-2 text-xs text-muted-foreground', this.class()),
  );
}

/**
 * Leading icon slot inside `LkCheckpoint`.
 */
@Component({
  selector: 'lk-checkpoint-icon',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'checkpoint-icon',
    'aria-hidden': 'true',
    '[class]': 'hostClass()',
  },
  template: `
    <ng-content>
      <lucide-icon [img]="BookmarkIcon" class="size-3.5 shrink-0" />
    </ng-content>
  `,
})
export class LkCheckpointIcon {
  protected readonly BookmarkIcon = BookmarkIcon;
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn('inline-flex shrink-0 items-center justify-center text-muted-foreground', this.class()),
  );
}

/**
 * Action trigger button inside `LkCheckpoint` to restore the conversation to this turn.
 */
@Directive({
  selector: 'button[lkCheckpointTrigger], lk-checkpoint-trigger',
  host: {
    'data-slot': 'checkpoint-trigger',
    type: 'button',
    '[class]': 'hostClass()',
    '(click)': 'restore.emit()',
  },
})
export class LkCheckpointTrigger {
  readonly variant = input<ButtonVariant>('ghost');
  readonly size = input<ButtonSize>('xs');
  readonly class = input<string>('');

  readonly restore = output<void>();

  protected readonly hostClass = computed(() =>
    cn(
      buttonVariants({ variant: this.variant(), size: this.size() }),
      'h-6 shrink-0 px-2 text-xs text-muted-foreground hover:text-foreground',
      this.class(),
    ),
  );
}
