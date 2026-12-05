import deepmerge from 'deepmerge';
import type {
  ComponentsConfig,
  RegistryItem,
  RegistryItemCssVars,
} from '../schema/index.js';
import { fetchRegistryItem } from './api.js';
import { RegistryError } from './errors.js';

export interface ResolvedRegistryTree {
  items: RegistryItem[];
  dependencies: string[];
  devDependencies: string[];
  cssVars: RegistryItemCssVars;
}

export async function resolveRegistryTree(
  itemNames: string[],
  config?: ComponentsConfig,
  fetcher: (name: string, cfg?: ComponentsConfig) => Promise<RegistryItem> = fetchRegistryItem
): Promise<ResolvedRegistryTree> {
  const visited = new Set<string>();
  const visiting = new Set<string>();
  const items: RegistryItem[] = [];

  async function visit(name: string): Promise<void> {
    if (visited.has(name)) return;
    if (visiting.has(name)) {
      throw new RegistryError(`Circular registry dependency detected involving "${name}".`, {
        code: 'CIRCULAR_DEPENDENCY',
        suggestion: 'Remove the circular reference in registryDependencies.',
      });
    }

    visiting.add(name);
    const item = await fetcher(name, config);

    for (const dep of item.registryDependencies ?? []) {
      await visit(dep);
    }

    visiting.delete(name);
    visited.add(name);
    items.push(item);
  }

  for (const name of itemNames) {
    await visit(name);
  }

  const dependencies = [...new Set(items.flatMap((item) => item.dependencies ?? []))];
  const devDependencies = [...new Set(items.flatMap((item) => item.devDependencies ?? []))];

  let cssVars: RegistryItemCssVars = {};
  for (const item of items) {
    if (item.cssVars) {
      cssVars = deepmerge(cssVars, item.cssVars);
    }
  }

  return {
    items,
    dependencies,
    devDependencies,
    cssVars,
  };
}
