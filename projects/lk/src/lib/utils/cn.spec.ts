import { cn, cva, type VariantProps } from './cn';

describe('cn()', () => {
  it('merges strings, conditional objects, arrays, and ignores falsy values', () => {
    const result = cn(
      'px-2',
      ['py-1', false && 'hidden', null, undefined],
      { 'font-medium': true, 'text-muted-foreground': false },
      '',
    );

    expect(result).toBe('px-2 py-1 font-medium');
  });

  it('returns an empty string when no truthy classes remain', () => {
    expect(cn(false, null, undefined, '', [''])).toBe('');
  });

  it('resolves conflicting Tailwind utility classes with later classes winning', () => {
    expect(cn('p-2 text-sm', 'p-4')).toBe('text-sm p-4');
    expect(cn('bg-primary text-primary-foreground', 'bg-secondary')).toBe(
      'text-primary-foreground bg-secondary',
    );
  });

  it('composes cva variants with consumer class overrides cleanly', () => {
    const buttonVariants = cva('inline-flex items-center px-4 py-2 text-sm', {
      variants: {
        variant: {
          default: 'bg-primary text-primary-foreground',
          ghost: 'bg-transparent text-foreground',
        },
      },
      defaultVariants: {
        variant: 'default',
      },
    });

    type ButtonVariants = VariantProps<typeof buttonVariants>;
    const props: ButtonVariants = { variant: 'ghost' };

    expect(cn(buttonVariants(props), 'px-6 bg-accent')).toBe(
      'inline-flex items-center py-2 text-sm text-foreground px-6 bg-accent',
    );
  });
});
