import { fetchRegistryItem } from '../registry/api.js';
import { RegistryError } from '../registry/errors.js';
import type { RegistryItem } from '../schema/index.js';
import { getConfig } from '../utils/get-config.js';
import { logger } from '../utils/logger.js';

export interface ViewOptions {
  cwd: string;
}

export async function runView(
  items: string[],
  options: ViewOptions
): Promise<RegistryItem[]> {
  if (items.length === 0) {
    throw new RegistryError('Please specify at least one registry item to view.', {
      code: 'ITEM_NOT_FOUND',
      suggestion: 'Example: `lk view button`',
    });
  }

  const config = getConfig(options.cwd) ?? undefined;
  const results: RegistryItem[] = [];

  for (const name of items) {
    const item = await fetchRegistryItem(name, config);
    results.push(item);

    logger.info(`${item.name} (${item.type})`);
    if (item.description) logger.info(`  Description: ${item.description}`);
    if (item.dependencies?.length) {
      logger.info(`  Dependencies: ${item.dependencies.join(', ')}`);
    }
    if (item.registryDependencies?.length) {
      logger.info(`  Registry Dependencies: ${item.registryDependencies.join(', ')}`);
    }
    if (item.files?.length) {
      logger.info(`  Files:`);
      for (const f of item.files) {
        logger.info(`    - ${f.path}`);
      }
    }
  }

  return results;
}
