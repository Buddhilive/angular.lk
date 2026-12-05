import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export { cva, type VariantProps } from 'class-variance-authority';

/**
 * Merges class names using `clsx` and resolves Tailwind utility conflicts via `tailwind-merge`.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
