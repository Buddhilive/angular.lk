import { Component, computed, input } from '@angular/core';
import { cn } from '../../utils/cn';

export type PersonaState = 'idle' | 'listening' | 'thinking' | 'speaking' | 'asleep';
export type PersonaVariant = 'obsidian' | 'opal' | 'halo';

const VARIANT_COLORS: Record<
  PersonaVariant,
  { core: string; ring: string; glow: string }
> = {
  obsidian: {
    core: 'from-zinc-700 via-zinc-900 to-black dark:from-zinc-200 dark:via-zinc-500 dark:to-zinc-900',
    ring: 'border-zinc-500/40',
    glow: 'bg-zinc-500/20',
  },
  opal: {
    core: 'from-sky-400 via-indigo-500 to-violet-600',
    ring: 'border-sky-400/50',
    glow: 'bg-indigo-500/25',
  },
  halo: {
    core: 'from-emerald-400 via-teal-500 to-cyan-600',
    ring: 'border-emerald-400/50',
    glow: 'bg-teal-500/25',
  },
};

/**
 * Reactive visual presence orb representing conversational voice agent state.
 */
@Component({
  selector: 'lk-persona',
  host: {
    'data-slot': 'persona',
    role: 'img',
    '[attr.aria-label]': '"AI persona state: " + state()',
    '[attr.data-state]': 'state()',
    '[attr.data-variant]': 'variant()',
    '[class]': 'hostClass()',
  },
  template: `
    <div class="relative flex size-full items-center justify-center">
      <!-- Outer reactive halo -->
      <span
        aria-hidden="true"
        [class]="haloClass()"
      ></span>
      <!-- Thinking rotating ring -->
      <span
        aria-hidden="true"
        [class]="ringClass()"
      ></span>
      <!-- Inner core orb -->
      <span
        aria-hidden="true"
        [class]="coreClass()"
      ></span>
    </div>
  `,
})
export class LkPersona {
  readonly state = input<PersonaState>('idle');
  readonly variant = input<PersonaVariant>('opal');
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn(
      'relative inline-flex items-center justify-center select-none',
      this.size() === 'sm' && 'size-10',
      this.size() === 'md' && 'size-16',
      this.size() === 'lg' && 'size-24',
      this.class(),
    ),
  );

  protected readonly haloClass = computed(() => {
    const v = VARIANT_COLORS[this.variant()];
    const s = this.state();
    return cn(
      'absolute inset-0 rounded-full blur-md transition-all duration-500 motion-reduce:animate-none',
      v.glow,
      s === 'asleep' && 'scale-75 opacity-25',
      s === 'idle' && 'scale-95 opacity-60',
      s === 'listening' && 'scale-110 opacity-90 animate-pulse',
      s === 'thinking' && 'scale-105 opacity-80 animate-pulse',
      s === 'speaking' && 'scale-125 opacity-100 animate-ping',
    );
  });

  protected readonly ringClass = computed(() => {
    const v = VARIANT_COLORS[this.variant()];
    const s = this.state();
    return cn(
      'absolute inset-1 rounded-full border-2 border-dashed transition-all duration-500 motion-reduce:animate-none',
      v.ring,
      s === 'asleep' && 'opacity-20',
      s === 'thinking' && 'animate-spin',
      s === 'speaking' && 'scale-110',
      s === 'listening' && 'scale-105',
    );
  });

  protected readonly coreClass = computed(() => {
    const v = VARIANT_COLORS[this.variant()];
    const s = this.state();
    return cn(
      'relative size-3/5 rounded-full bg-gradient-to-br shadow-inner transition-transform duration-300 motion-reduce:animate-none',
      v.core,
      s === 'asleep' && 'scale-75 opacity-50',
      s === 'listening' && 'scale-105',
      s === 'speaking' && 'scale-110 animate-pulse',
    );
  });
}
