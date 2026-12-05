import { computed, Directive, input } from '@angular/core';
import { cn } from '../../utils/cn';

export type MessageAlign = 'start' | 'end';

/**
 * Vertical stack of chat messages.
 */
@Directive({
  selector: 'lk-message-group, [lkMessageGroup]',
  host: {
    'data-slot': 'message-group',
    '[class]': 'hostClass()',
  },
})
export class LkMessageGroup {
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn('flex min-w-0 flex-col gap-2', this.class()),
  );
}

/**
 * Individual conversation turn supporting `start` (incoming) and `end` (outgoing) alignment.
 */
@Directive({
  selector: 'lk-message, [lkMessage]',
  host: {
    'data-slot': 'message',
    '[attr.data-align]': 'align()',
    '[class]': 'hostClass()',
  },
})
export class LkMessage {
  readonly align = input<MessageAlign>('start');
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn(
      'group/message relative flex w-full min-w-0 gap-2 text-sm data-[align=end]:flex-row-reverse',
      this.class(),
    ),
  );
}

/**
 * Avatar slot anchored to the bottom edge of a message, shifting up when a footer is present.
 */
@Directive({
  selector: 'lk-message-avatar, [lkMessageAvatar]',
  host: {
    'data-slot': 'message-avatar',
    '[class]': 'hostClass()',
  },
})
export class LkMessageAvatar {
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn(
      'flex w-fit min-w-8 shrink-0 items-center justify-center self-end overflow-hidden rounded-full bg-muted group-has-data-[slot=message-footer]/message:-translate-y-8',
      this.class(),
    ),
  );
}

/**
 * Content column inside a message holding headers, bubbles, attachments, and footers.
 */
@Directive({
  selector: 'lk-message-content, [lkMessageContent]',
  host: {
    'data-slot': 'message-content',
    '[class]': 'hostClass()',
  },
})
export class LkMessageContent {
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn(
      'flex w-full min-w-0 flex-col gap-2.5 wrap-break-word group-data-[align=end]/message:*:data-slot:self-end',
      this.class(),
    ),
  );
}

/**
 * Metadata header row (sender name, model badge) aligned with message bubbles.
 */
@Directive({
  selector: 'lk-message-header, [lkMessageHeader]',
  host: {
    'data-slot': 'message-header',
    '[class]': 'hostClass()',
  },
})
export class LkMessageHeader {
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn(
      'flex max-w-full min-w-0 items-center px-3 text-xs font-medium text-muted-foreground group-has-data-[variant=ghost]/message:px-0',
      this.class(),
    ),
  );
}

/**
 * Metadata footer row (timestamps, delivery status, actions) aligned with message bubbles.
 */
@Directive({
  selector: 'lk-message-footer, [lkMessageFooter]',
  host: {
    'data-slot': 'message-footer',
    '[class]': 'hostClass()',
  },
})
export class LkMessageFooter {
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn(
      'flex max-w-full min-w-0 items-center px-3 text-xs font-medium text-muted-foreground group-has-data-[variant=ghost]/message:px-0 group-data-[align=end]/message:justify-end',
      this.class(),
    ),
  );
}
