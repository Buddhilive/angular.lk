import ora from 'ora';
import prompts from 'prompts';
import { RegistryError } from '../registry/errors.js';
import { resolveRegistryTree } from '../registry/resolver.js';
import { updateTailwindCss } from '../transformers/css-updater.js';
import { updateDependencies } from '../updaters/update-dependencies.js';
import { updateFiles, type UpdateFilesResult } from '../updaters/update-files.js';
import { getConfig, requireConfig } from '../utils/get-config.js';
import { logger } from '../utils/logger.js';
import { runInit } from './init.js';

export interface AddOptions {
  cwd: string;
  yes?: boolean;
  overwrite?: boolean;
  skipInstall?: boolean;
}

export async function runAdd(
  components: string[],
  options: AddOptions
): Promise<UpdateFilesResult> {
  if (components.length === 0) {
    throw new RegistryError('Please specify at least one component or block to add.', {
      code: 'ITEM_NOT_FOUND',
      suggestion: 'Example: `lk add button dialog`',
    });
  }

  let config = getConfig(options.cwd);
  if (!config) {
    if (options.yes) {
      await runInit({ cwd: options.cwd, defaults: true, skipInstall: options.skipInstall });
      config = requireConfig(options.cwd);
    } else {
      const { initNow } = await prompts({
        type: 'confirm',
        name: 'initNow',
        message: 'No components.json found. Would you like to initialize angular.lk now?',
        initial: true,
      });
      if (!initNow) {
        throw new RegistryError('Cannot add components without components.json.', {
          code: 'CONFIG_NOT_FOUND',
          suggestion: 'Run `lk init` first.',
        });
      }
      await runInit({ cwd: options.cwd, defaults: true, skipInstall: options.skipInstall });
      config = requireConfig(options.cwd);
    }
  }

  const spinner = ora('Resolving registry items and dependencies...').start();
  try {
    const resolved = await resolveRegistryTree(components, config);
    const allFiles = resolved.items.flatMap((item) => item.files ?? []);

    spinner.text = 'Writing component files...';
    const fileResult = await updateFiles(allFiles, config, {
      overwrite: options.overwrite,
      yes: options.yes,
    });

    if (
      resolved.cssVars &&
      ((resolved.cssVars.light && Object.keys(resolved.cssVars.light).length > 0) ||
        (resolved.cssVars.dark && Object.keys(resolved.cssVars.dark).length > 0))
    ) {
      updateTailwindCss(config.resolvedPaths.tailwindCss, {
        cssVars: resolved.cssVars,
      });
    }

    spinner.text = 'Checking npm dependencies...';
    await updateDependencies(resolved.dependencies, resolved.devDependencies, {
      cwd: config.resolvedPaths.cwd,
      skipInstall: options.skipInstall,
    });

    spinner.succeed(
      `Done (${fileResult.created.length} created, ${fileResult.updated.length} updated, ${fileResult.skipped.length} skipped).`
    );

    for (const file of fileResult.created) logger.success(`Created ${file}`);
    for (const file of fileResult.updated) logger.success(`Updated ${file}`);
    for (const file of fileResult.skipped) logger.info(`Skipped ${file}`);

    return fileResult;
  } catch (error) {
    spinner.fail('Failed to add registry items.');
    throw error;
  }
}
