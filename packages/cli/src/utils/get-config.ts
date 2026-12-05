import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { RegistryError } from '../registry/errors.js';
import {
  rawConfigSchema,
  type ComponentsConfig,
  type RawConfig,
  type ResolvedPaths,
} from '../schema/index.js';
import { getProjectInfo, type ProjectInfo } from './get-project-info.js';

export const COMPONENTS_CONFIG_FILE = 'components.json';

/**
 * Resolves an alias such as `@/components/ui` or `src/app/ui` to an absolute filesystem path
 * using tsconfig.json `paths` when present, or falling back to `sourceRoot` / `cwd`.
 */
export function resolveAliasToPath(
  alias: string,
  cwd: string,
  projectInfo?: Pick<ProjectInfo, 'sourceRoot' | 'tsconfigPath' | 'tsconfigPaths' | 'tsconfigBaseUrl'>
): string {
  const cleanAlias = alias.replace(/\\/g, '/');

  if (projectInfo && Object.keys(projectInfo.tsconfigPaths).length > 0) {
    const baseDir = projectInfo.tsconfigPath
      ? path.resolve(
          path.dirname(projectInfo.tsconfigPath),
          projectInfo.tsconfigBaseUrl ?? '.'
        )
      : cwd;

    for (const [pattern, targets] of Object.entries(projectInfo.tsconfigPaths)) {
      const target = targets[0];
      if (!target) continue;

      if (pattern.endsWith('/*')) {
        const prefix = pattern.slice(0, -1); // keep trailing '/'
        if (cleanAlias.startsWith(prefix)) {
          const rest = cleanAlias.slice(prefix.length);
          const targetPrefix = target.endsWith('/*') ? target.slice(0, -1) : target;
          return path.resolve(baseDir, targetPrefix, rest);
        }
      } else if (cleanAlias === pattern) {
        return path.resolve(baseDir, target);
      }
    }
  }

  // Fallback for `@/...` when tsconfig has no paths configured: map `@/` -> `<sourceRoot>/app/` or `<sourceRoot>/`.
  if (cleanAlias.startsWith('@/')) {
    const rootBase = projectInfo?.sourceRoot ?? path.join(cwd, 'src');
    return path.resolve(rootBase, cleanAlias.slice(2));
  }

  return path.resolve(cwd, cleanAlias);
}

export function resolveConfigPaths(
  cwd: string,
  raw: RawConfig,
  projectInfo?: ProjectInfo
): ComponentsConfig {
  const info =
    projectInfo ??
    (() => {
      try {
        return getProjectInfo(cwd);
      } catch {
        return undefined;
      }
    })();

  const componentsPath = resolveAliasToPath(raw.aliases.components, cwd, info);
  const utilsPath = resolveAliasToPath(raw.aliases.utils, cwd, info);
  const uiPath = raw.aliases.ui
    ? resolveAliasToPath(raw.aliases.ui, cwd, info)
    : path.join(componentsPath, 'ui');
  const blocksPath = raw.aliases.blocks
    ? resolveAliasToPath(raw.aliases.blocks, cwd, info)
    : path.join(componentsPath, 'blocks');
  const servicesPath = raw.aliases.services
    ? resolveAliasToPath(raw.aliases.services, cwd, info)
    : path.resolve(path.dirname(utilsPath), 'services');
  const tokensPath = raw.aliases.tokens
    ? resolveAliasToPath(raw.aliases.tokens, cwd, info)
    : path.resolve(path.dirname(utilsPath), 'tokens');

  const resolvedPaths: ResolvedPaths = {
    cwd: path.resolve(cwd),
    tailwindConfig: raw.tailwind.config ? path.resolve(cwd, raw.tailwind.config) : '',
    tailwindCss: path.resolve(cwd, raw.tailwind.css),
    utils: utilsPath,
    components: componentsPath,
    ui: uiPath,
    blocks: blocksPath,
    services: servicesPath,
    tokens: tokensPath,
  };

  return {
    ...raw,
    resolvedPaths,
  };
}

export function getRawConfig(cwd: string): RawConfig | null {
  const configPath = path.join(path.resolve(cwd), COMPONENTS_CONFIG_FILE);
  if (!existsSync(configPath)) {
    return null;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(configPath, 'utf8'));
  } catch (cause) {
    throw new RegistryError(`Invalid JSON in ${configPath}.`, {
      code: 'INVALID_SCHEMA',
      suggestion: 'Fix the JSON syntax in components.json or re-run `lk init --force`.',
      cause,
    });
  }

  const result = rawConfigSchema.safeParse(parsed);
  if (!result.success) {
    throw new RegistryError(`Invalid components.json: ${result.error.message}`, {
      code: 'INVALID_SCHEMA',
      suggestion: 'Run `lk init --force` to regenerate a valid components.json.',
      cause: result.error,
    });
  }

  return result.data;
}

export function getConfig(cwd: string): ComponentsConfig | null {
  const raw = getRawConfig(cwd);
  if (!raw) return null;
  return resolveConfigPaths(cwd, raw);
}

export function requireConfig(cwd: string): ComponentsConfig {
  const config = getConfig(cwd);
  if (!config) {
    throw new RegistryError(`No ${COMPONENTS_CONFIG_FILE} found in ${path.resolve(cwd)}.`, {
      code: 'CONFIG_NOT_FOUND',
      suggestion: 'Run `lk init` first to configure your Angular workspace.',
    });
  }
  return config;
}
