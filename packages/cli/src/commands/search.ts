import fuzzysort from 'fuzzysort';
import { fetchRegistryIndex } from '../registry/api.js';
import type { RegistryIndexItem } from '../schema/index.js';
import { getConfig } from '../utils/get-config.js';
import { logger } from '../utils/logger.js';

export interface SearchOptions {
  cwd: string;
  query?: string;
  registry?: string;
  limit?: number;
  offset?: number;
}

export interface SearchResult {
  items: Array<RegistryIndexItem & { registry: string }>;
  pagination: {
    total: number;
    offset: number;
    limit: number;
    hasMore: boolean;
  };
}

export async function runSearch(options: SearchOptions): Promise<SearchResult> {
  const config = getConfig(options.cwd) ?? undefined;
  const registryTargets = options.registry
    ? [options.registry]
    : ['@buddhilive', ...Object.keys(config?.registries ?? {})];

  const allItems: Array<RegistryIndexItem & { registry: string }> = [];
  for (const reg of [...new Set(registryTargets)]) {
    const index = await fetchRegistryIndex(reg, config);
    for (const item of index.items) {
      allItems.push({ ...item, registry: reg });
    }
  }

  let filtered = allItems;
  if (options.query?.trim()) {
    const results = fuzzysort.go(options.query.trim(), allItems, {
      keys: ['name', 'title', 'description'],
      threshold: -1000,
    });
    filtered = results.map((r) => r.obj);
  }

  const limit = Math.max(1, options.limit ?? 20);
  const offset = Math.max(0, options.offset ?? 0);
  const page = filtered.slice(offset, offset + limit);
  const hasMore = offset + limit < filtered.length;

  for (const item of page) {
    const desc = item.description ? ` — ${item.description}` : '';
    logger.info(`${item.name} (${item.type}, ${item.registry})${desc}`);
  }
  if (hasMore) {
    logger.info(`Showing ${offset + 1}-${offset + page.length} of ${filtered.length} (use --offset ${offset + limit} for more)`);
  }

  return {
    items: page,
    pagination: {
      total: filtered.length,
      offset,
      limit,
      hasMore,
    },
  };
}
