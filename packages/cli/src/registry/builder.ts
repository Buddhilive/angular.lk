import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import {
  registryIndexSchema,
  registryItemSchema,
  registrySchema,
  type RegistryIndex,
  type RegistryItem,
} from '../schema/index.js';
import { isSafeTarget } from '../utils/is-safe-target.js';
import { RegistryError } from './errors.js';

export interface BuildRegistryOptions {
  cwd: string;
  registryFile?: string;
  outputDir?: string;
}

export interface BuildRegistryResult {
  outputDir: string;
  itemCount: number;
  items: string[];
}

export async function buildRegistry(
  options: BuildRegistryOptions
): Promise<BuildRegistryResult> {
  const cwd = path.resolve(options.cwd);
  const registryPath = path.resolve(cwd, options.registryFile ?? 'registry.json');
  const outputDir = path.resolve(cwd, options.outputDir ?? 'public/r');

  if (!existsSync(registryPath)) {
    throw new RegistryError(`Registry manifest not found: ${registryPath}`, {
      code: 'REGISTRY_NOT_FOUND',
      suggestion: 'Create a registry.json file or pass --registry <path>.',
    });
  }

  let rawJson: unknown;
  try {
    rawJson = JSON.parse(readFileSync(registryPath, 'utf8'));
  } catch (cause) {
    throw new RegistryError(`Invalid JSON in ${registryPath}.`, {
      code: 'INVALID_SCHEMA',
      cause,
    });
  }

  const parsed = registrySchema.safeParse(rawJson);
  if (!parsed.success) {
    throw new RegistryError(`Invalid registry.json schema: ${parsed.error.message}`, {
      code: 'INVALID_SCHEMA',
      cause: parsed.error,
    });
  }

  mkdirSync(outputDir, { recursive: true });
  const registry = parsed.data;
  const compiledItems: RegistryItem[] = [];

  for (const item of registry.items) {
    const compiledFiles = [];
    for (const file of item.files ?? []) {
      if (!isSafeTarget(file.path, cwd)) {
        throw new RegistryError(
          `Unsafe file path "${file.path}" in registry item "${item.name}".`,
          { code: 'UNSAFE_TARGET' }
        );
      }

      let content = file.content;
      if (content === undefined) {
        const absFile = path.resolve(cwd, file.path);
        if (!existsSync(absFile)) {
          throw new RegistryError(
            `Source file "${file.path}" referenced by "${item.name}" does not exist.`,
            {
              code: 'ITEM_NOT_FOUND',
              suggestion: `Verify the path in ${path.basename(registryPath)}.`,
            }
          );
        }
        content = readFileSync(absFile, 'utf8');
      }

      compiledFiles.push({
        ...file,
        content,
      });
    }

    const compiledItem: RegistryItem = {
      $schema: 'https://angular.lk/schema/registry-item.json',
      ...item,
      files: compiledFiles.length > 0 ? compiledFiles : undefined,
    };

    registryItemSchema.parse(compiledItem);
    writeFileSync(
      path.join(outputDir, `${item.name}.json`),
      `${JSON.stringify(compiledItem, null, 2)}\n`,
      'utf8'
    );
    compiledItems.push(compiledItem);
  }

  const indexPayload: RegistryIndex = {
    name: registry.name,
    homepage: registry.homepage,
    items: compiledItems.map(({ files, ...rest }) => ({
      ...rest,
      files: files?.map(({ path: p, type, target }) => ({ path: p, type, target })),
    })),
  };

  registryIndexSchema.parse(indexPayload);
  writeFileSync(
    path.join(outputDir, 'index.json'),
    `${JSON.stringify(indexPayload, null, 2)}\n`,
    'utf8'
  );

  return {
    outputDir,
    itemCount: compiledItems.length,
    items: compiledItems.map((i) => i.name),
  };
}
