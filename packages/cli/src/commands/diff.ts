import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { createPatch } from 'diff';
import { fetchRegistryItem } from '../registry/api.js';
import { RegistryError } from '../registry/errors.js';
import {
  resolveTargetFilePath,
  transformImports,
} from '../transformers/import-transformer.js';
import { requireConfig } from '../utils/get-config.js';
import { logger } from '../utils/logger.js';

export interface DiffOptions {
  cwd: string;
}

export interface FileDiffResult {
  file: string;
  patch: string;
}

export async function runDiff(
  component: string,
  options: DiffOptions
): Promise<FileDiffResult[]> {
  if (!component) {
    throw new RegistryError('Please specify a component name to diff.', {
      code: 'ITEM_NOT_FOUND',
      suggestion: 'Example: `lk diff button`',
    });
  }

  const config = requireConfig(options.cwd);
  const item = await fetchRegistryItem(component, config);
  const diffs: FileDiffResult[] = [];
  let foundAnyLocalFile = false;

  for (const file of item.files ?? []) {
    if (file.content === undefined) continue;
    const relTarget = resolveTargetFilePath(file, config);
    const absTarget = path.resolve(config.resolvedPaths.cwd, relTarget);
    if (!existsSync(absTarget)) {
      continue;
    }

    foundAnyLocalFile = true;
    const localContent = readFileSync(absTarget, 'utf8');
    const upstreamTransformed = transformImports(file.content, relTarget, config);

    if (localContent !== upstreamTransformed) {
      const patch = createPatch(
        relTarget,
        upstreamTransformed,
        localContent,
        'upstream',
        'local'
      );
      diffs.push({ file: relTarget, patch });
    }
  }

  if (!foundAnyLocalFile) {
    throw new RegistryError(`Component "${component}" is not installed locally.`, {
      code: 'ITEM_NOT_FOUND',
      suggestion: `Run \`lk add ${component}\` to install it first.`,
    });
  }

  if (diffs.length === 0) {
    logger.success(`No differences found for ${component}.`);
  } else {
    for (const d of diffs) {
      logger.info(d.patch);
    }
  }

  return diffs;
}
