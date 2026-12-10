import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import ora from 'ora';
import prompts from 'prompts';
import { fetchRegistryItem } from '../registry/api.js';
import type { ComponentsConfig, RegistryItem } from '../schema/index.js';
import { updateTailwindCss } from '../transformers/css-updater.js';
import { resolveTargetFilePath, transformImports } from '../transformers/import-transformer.js';
import { updateDependencies } from '../updaters/update-dependencies.js';
import { updateFiles } from '../updaters/update-files.js';
import { requireConfig } from '../utils/get-config.js';
import { logger } from '../utils/logger.js';

export interface UpdateOptions {
  cwd: string;
  yes?: boolean;
  skipInstall?: boolean;
}

export interface UpdateResult {
  checked: string[];
  updated: string[];
  skipped: string[];
  upToDate: string[];
}

function collectCandidateNames(config: ComponentsConfig): string[] {
  const names = new Set<string>();
  const dirs = [
    config.resolvedPaths.ui,
    config.resolvedPaths.blocks,
    config.resolvedPaths.services,
    config.resolvedPaths.components,
  ];

  for (const dir of dirs) {
    if (!dir || !existsSync(dir)) continue;
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (entry.name === 'ui' || entry.name === 'blocks') continue;
        names.add(entry.name);
      } else if (entry.isFile() && entry.name.endsWith('.ts') && !entry.name.endsWith('.spec.ts')) {
        names.add(entry.name.replace(/\.ts$/, ''));
      }
    }
  }

  return Array.from(names).sort();
}

function getChangedFiles(item: RegistryItem, config: ComponentsConfig): string[] {
  const changed: string[] = [];
  for (const file of item.files ?? []) {
    if (file.content === undefined) continue;
    const relTarget = resolveTargetFilePath(file, config);
    const absTarget = path.resolve(config.resolvedPaths.cwd, relTarget);
    if (!existsSync(absTarget)) {
      changed.push(relTarget);
      continue;
    }
    const localContent = readFileSync(absTarget, 'utf8');
    const upstreamTransformed = transformImports(file.content, relTarget, config);
    if (localContent !== upstreamTransformed) {
      changed.push(relTarget);
    }
  }
  return changed;
}

export async function runUpdate(
  components: string[],
  options: UpdateOptions
): Promise<UpdateResult> {
  const config = requireConfig(options.cwd);
  const candidates = components.length > 0 ? components : collectCandidateNames(config);

  const result: UpdateResult = {
    checked: [],
    updated: [],
    skipped: [],
    upToDate: [],
  };

  if (candidates.length === 0) {
    logger.info('No installed angular.lk components found to update.');
    return result;
  }

  const spinner = ora('Analyzing installed components from components.json...').start();
  const outdated: Array<{ name: string; item: RegistryItem; changedFiles: string[] }> = [];

  for (const name of candidates) {
    let item: RegistryItem;
    try {
      item = await fetchRegistryItem(name, config);
    } catch {
      continue;
    }
    result.checked.push(name);
    const changedFiles = getChangedFiles(item, config);
    if (changedFiles.length === 0) {
      result.upToDate.push(name);
    } else {
      outdated.push({ name, item, changedFiles });
    }
  }

  spinner.stop();

  if (outdated.length === 0) {
    logger.success(`All ${result.checked.length} installed component(s) are already up to date.`);
    return result;
  }

  logger.info(
    `Found ${outdated.length} component(s) with upstream updates (${result.upToDate.length} already up to date).`
  );

  const depsToInstall = new Set<string>();
  const devDepsToInstall = new Set<string>();

  for (const { name, item, changedFiles } of outdated) {
    let shouldReplace = Boolean(options.yes);
    if (!shouldReplace) {
      const response = await prompts({
        type: 'confirm',
        name: 'replace',
        message: `Replace "${name}"? (${changedFiles.length} file(s) differ: ${changedFiles.join(', ')})`,
        initial: true,
      });
      shouldReplace = Boolean(response.replace);
    }

    if (!shouldReplace) {
      result.skipped.push(name);
      logger.info(`Skipped ${name}`);
      continue;
    }

    await updateFiles(item.files ?? [], config, { overwrite: true, yes: true });

    if (
      item.cssVars &&
      ((item.cssVars.light && Object.keys(item.cssVars.light).length > 0) ||
        (item.cssVars.dark && Object.keys(item.cssVars.dark).length > 0))
    ) {
      updateTailwindCss(config.resolvedPaths.tailwindCss, { cssVars: item.cssVars });
    }

    for (const dep of item.dependencies ?? []) depsToInstall.add(dep);
    for (const dep of item.devDependencies ?? []) devDepsToInstall.add(dep);

    result.updated.push(name);
    logger.success(`Updated ${name}`);
  }

  if (depsToInstall.size > 0 || devDepsToInstall.size > 0) {
    await updateDependencies(Array.from(depsToInstall), Array.from(devDepsToInstall), {
      cwd: config.resolvedPaths.cwd,
      skipInstall: options.skipInstall,
    });
  }

  return result;
}
