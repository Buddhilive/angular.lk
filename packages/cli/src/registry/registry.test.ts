import { describe, expect, it, vi } from 'vitest';
import type { RegistryItem } from '../schema/index.js';
import { resolveRegistryTree } from './resolver.js';

describe('resolveRegistryTree', () => {
  const catalog: Record<string, RegistryItem> = {
    cn: {
      name: 'cn',
      type: 'registry:lib',
      dependencies: ['clsx', 'tailwind-merge'],
      files: [{ path: 'utils/cn.ts', type: 'registry:lib', content: 'export const cn = () => "";' }],
    },
    button: {
      name: 'button',
      type: 'registry:ui',
      dependencies: ['class-variance-authority'],
      registryDependencies: ['cn'],
      files: [{ path: 'components/button/button.ts', type: 'registry:ui', content: 'export class LkButton {}' }],
    },
    dialog: {
      name: 'dialog',
      type: 'registry:ui',
      registryDependencies: ['button', 'cn'],
      files: [{ path: 'components/dialog/dialog.ts', type: 'registry:ui', content: 'export class LkDialog {}' }],
    },
    cycleA: {
      name: 'cycleA',
      type: 'registry:ui',
      registryDependencies: ['cycleB'],
    },
    cycleB: {
      name: 'cycleB',
      type: 'registry:ui',
      registryDependencies: ['cycleA'],
    },
  };

  it('resolves transitive registryDependencies and deduplicates shared items & npm deps', async () => {
    const fetcher = vi.fn(async (name: string) => {
      const item = catalog[name];
      if (!item) throw new Error(`Missing ${name}`);
      return item;
    });

    const tree = await resolveRegistryTree(['dialog', 'button'], undefined, fetcher);
    expect(tree.items.map((i) => i.name)).toEqual(['cn', 'button', 'dialog']);
    expect(tree.dependencies).toEqual(['clsx', 'tailwind-merge', 'class-variance-authority']);
    expect(fetcher).toHaveBeenCalledTimes(3);
  });

  it('throws CIRCULAR_DEPENDENCY on cycles', async () => {
    const fetcher = async (name: string) => catalog[name]!;
    await expect(resolveRegistryTree(['cycleA'], undefined, fetcher)).rejects.toThrow(
      /Circular registry dependency/i
    );
  });
});
