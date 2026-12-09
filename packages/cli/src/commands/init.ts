import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import ora from 'ora';
import prompts from 'prompts';
import { RegistryError } from '../registry/errors.js';
import {
  BASE_COLORS,
  STYLE_PRESETS,
  type RawConfig,
} from '../schema/index.js';
import { updateTailwindCss } from '../transformers/css-updater.js';
import { updateDependencies } from '../updaters/update-dependencies.js';
import { COMPONENTS_CONFIG_FILE, getRawConfig, resolveConfigPaths } from '../utils/get-config.js';
import { getProjectInfo } from '../utils/get-project-info.js';
import { logger } from '../utils/logger.js';
import { runUpdate } from './update.js';

export const CN_HELPER_TEMPLATE = `import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export { cva, type VariantProps } from 'class-variance-authority';
export type { ClassValue } from 'clsx';

/**
 * Merges conditional class values with \`clsx\` and resolves Tailwind CSS utility conflicts via \`tailwind-merge\`.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
`;

export const CORE_DEPENDENCIES = [
  'clsx',
  'tailwind-merge',
  'class-variance-authority',
  '@lucide/angular',
];

export interface InitOptions {
  cwd: string;
  yes?: boolean;
  defaults?: boolean;
  force?: boolean;
  skipInstall?: boolean;
  project?: string;
  style?: string;
  baseColor?: string;
}

export async function runInit(options: InitOptions): Promise<RawConfig> {
  const cwd = path.resolve(options.cwd);
  const projectInfo = getProjectInfo(cwd, options.project);

  const configPath = path.join(cwd, COMPONENTS_CONFIG_FILE);
  if (existsSync(configPath) && !options.force) {
    if (options.yes || options.defaults) {
      throw new RegistryError(`${COMPONENTS_CONFIG_FILE} already exists in ${cwd}.`, {
        code: 'WORKSPACE_ERROR',
        suggestion:
          'Pass --force to overwrite the existing components.json, or run `lk update` to update installed components.',
      });
    }
    const { action } = await prompts({
      type: 'select',
      name: 'action',
      message: `${COMPONENTS_CONFIG_FILE} already exists. What would you like to do?`,
      choices: [
        { title: 'Update installed components (lk update)', value: 'update' },
        { title: 'Overwrite components.json', value: 'overwrite' },
        { title: 'Cancel', value: 'cancel' },
      ],
      initial: 0,
    });
    if (action === 'update') {
      await runUpdate([], { cwd, skipInstall: options.skipInstall });
      return getRawConfig(cwd)!;
    }
    if (action !== 'overwrite') {
      throw new RegistryError('Initialization cancelled.', {
        code: 'WORKSPACE_ERROR',
      });
    }
  }

  let selectedProject = projectInfo.activeProject;
  if (
    !options.project &&
    !options.defaults &&
    !options.yes &&
    projectInfo.projects.length > 1
  ) {
    const response = await prompts({
      type: 'select',
      name: 'project',
      message: 'Multiple Angular projects detected. Which project do you want to initialize?',
      choices: projectInfo.projects.map((p) => ({
        title: `${p.name} (${p.projectType} — ${p.sourceRoot})`,
        value: p.name,
      })),
    });
    if (response.project) {
      selectedProject =
        projectInfo.projects.find((p) => p.name === response.project) ?? selectedProject;
    }
  }

  const effectiveInfo = selectedProject
    ? getProjectInfo(cwd, selectedProject.name)
    : projectInfo;

  const defaultCssRel = effectiveInfo.tailwindCssPath
    ? path.relative(cwd, effectiveInfo.tailwindCssPath).replace(/\\/g, '/')
    : path.relative(cwd, path.join(effectiveInfo.sourceRoot, 'styles.css')).replace(/\\/g, '/');

  const defaultPrefix = effectiveInfo.hasPathAliases ? '@' : path.relative(cwd, path.join(effectiveInfo.sourceRoot, 'app')).replace(/\\/g, '/');

  const styleDefault = options.style ?? 'vega';
  const baseColorDefault = options.baseColor ?? 'neutral';

  let rawConfig: RawConfig;
  if (options.defaults || options.yes) {
    rawConfig = {
      $schema: 'https://angular.lk/schema/components.json',
      style: styleDefault,
      tailwind: {
        css: defaultCssRel,
        baseColor: baseColorDefault,
        cssVariables: true,
      },
      iconLibrary: '@lucide/angular',
      aliases: {
        components: `${defaultPrefix}/components`,
        ui: `${defaultPrefix}/components/ui`,
        utils: `${defaultPrefix}/lib/utils`,
        blocks: `${defaultPrefix}/blocks`,
        services: `${defaultPrefix}/services`,
      },
    };
  } else {
    const answers = await prompts([
      {
        type: 'select',
        name: 'style',
        message: 'Which style preset would you like to use?',
        choices: STYLE_PRESETS.map((s) => ({ title: s, value: s })),
        initial: 0,
      },
      {
        type: 'select',
        name: 'baseColor',
        message: 'Which color would you like to use as the base color?',
        choices: BASE_COLORS.map((c) => ({ title: c, value: c })),
        initial: 0,
      },
      {
        type: 'text',
        name: 'css',
        message: 'Where is your global Tailwind CSS file?',
        initial: defaultCssRel,
      },
      {
        type: 'text',
        name: 'components',
        message: 'Configure the import alias for components:',
        initial: `${defaultPrefix}/components`,
      },
      {
        type: 'text',
        name: 'utils',
        message: 'Configure the import alias for utils:',
        initial: `${defaultPrefix}/lib/utils`,
      },
    ]);

    if (!answers.style || !answers.css || !answers.components || !answers.utils) {
      throw new RegistryError('Initialization cancelled.', { code: 'WORKSPACE_ERROR' });
    }

    rawConfig = {
      $schema: 'https://angular.lk/schema/components.json',
      style: answers.style,
      tailwind: {
        css: answers.css,
        baseColor: answers.baseColor ?? baseColorDefault,
        cssVariables: true,
      },
      iconLibrary: '@lucide/angular',
      aliases: {
        components: answers.components,
        ui: `${answers.components}/ui`,
        utils: answers.utils,
        blocks: `${defaultPrefix}/blocks`,
        services: `${defaultPrefix}/services`,
      },
    };
  }

  const spinner = ora('Writing components.json and configuring workspace...').start();
  try {
    writeFileSync(configPath, `${JSON.stringify(rawConfig, null, 2)}\n`, 'utf8');

    const resolved = resolveConfigPaths(cwd, rawConfig, effectiveInfo);

    // Scaffold cn.ts
    mkdirSync(resolved.resolvedPaths.utils, { recursive: true });
    writeFileSync(path.join(resolved.resolvedPaths.utils, 'cn.ts'), CN_HELPER_TEMPLATE, 'utf8');

    // Update Tailwind v4 CSS tokens
    updateTailwindCss(resolved.resolvedPaths.tailwindCss, {
      baseColor: rawConfig.tailwind.baseColor,
      includeBaseTemplate: true,
    });

    spinner.text = 'Installing core dependencies...';
    await updateDependencies(CORE_DEPENDENCIES, [], {
      cwd,
      skipInstall: options.skipInstall,
    });

    spinner.succeed('Initialized angular.lk in your workspace.');
  } catch (error) {
    spinner.fail('Failed to initialize workspace.');
    throw error;
  }

  logger.info(`Config written to ${COMPONENTS_CONFIG_FILE}`);
  return rawConfig;
}
