import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import prompts from 'prompts';
import { RegistryError } from '../registry/errors.js';
import type { ComponentsConfig, RegistryItemFile } from '../schema/index.js';
import {
  resolveTargetFilePath,
  transformImports,
} from '../transformers/import-transformer.js';
import { isSafeTarget } from '../utils/is-safe-target.js';

export interface UpdateFilesResult {
  created: string[];
  updated: string[];
  skipped: string[];
}

export async function updateFiles(
  files: RegistryItemFile[],
  config: ComponentsConfig,
  options: { overwrite?: boolean; yes?: boolean }
): Promise<UpdateFilesResult> {
  const created: string[] = [];
  const updated: string[] = [];
  const skipped: string[] = [];

  for (const file of files) {
    if (file.content === undefined) {
      continue;
    }

    const relTarget = resolveTargetFilePath(file, config);
    if (!isSafeTarget(relTarget, config.resolvedPaths.cwd)) {
      throw new RegistryError(`Unsafe target path rejected: "${relTarget}".`, {
        code: 'UNSAFE_TARGET',
        suggestion: 'Registry file paths must stay strictly inside the workspace root.',
      });
    }

    const absTarget = path.resolve(config.resolvedPaths.cwd, relTarget);
    const transformedContent = transformImports(file.content, relTarget, config);

    if (existsSync(absTarget)) {
      const current = readFileSync(absTarget, 'utf8');
      if (current === transformedContent) {
        skipped.push(relTarget);
        continue;
      }

      let shouldOverwrite = Boolean(options.overwrite);
      if (!shouldOverwrite && !options.yes) {
        const answer = await prompts({
          type: 'confirm',
          name: 'overwrite',
          message: `File ${relTarget} already exists with local changes. Overwrite?`,
          initial: false,
        });
        shouldOverwrite = Boolean(answer.overwrite);
      }

      if (!shouldOverwrite) {
        skipped.push(relTarget);
        continue;
      }

      writeFileSync(absTarget, transformedContent, 'utf8');
      updated.push(relTarget);
    } else {
      mkdirSync(path.dirname(absTarget), { recursive: true });
      writeFileSync(absTarget, transformedContent, 'utf8');
      created.push(relTarget);
    }
  }

  return { created, updated, skipped };
}
