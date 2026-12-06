import path from 'node:path';
import { Project } from 'ts-morph';
import type { ComponentsConfig, RegistryItemFile } from '../schema/index.js';

function stripPrefix(filePath: string, prefixes: string[]): string {
  const normalized = filePath.replace(/\\/g, '/').replace(/^\/+/, '');
  for (const prefix of prefixes) {
    if (normalized.startsWith(prefix)) {
      return normalized.slice(prefix.length);
    }
  }
  return normalized;
}

/**
 * Computes the destination path (relative to `config.resolvedPaths.cwd`) for a RegistryFile.
 */
export function resolveTargetFilePath(
  file: RegistryItemFile,
  config: ComponentsConfig
): string {
  if (file.target) {
    return file.target.replace(/\\/g, '/');
  }

  const cwd = config.resolvedPaths.cwd;
  let destBase: string;
  let rel: string;

  switch (file.type) {
    case 'registry:ui':
      destBase = config.resolvedPaths.ui;
      rel = stripPrefix(file.path, ['projects/lk/src/lib/components/', 'lib/components/', 'components/', 'ui/']);
      break;
    case 'registry:block':
      destBase = config.resolvedPaths.blocks;
      rel = stripPrefix(file.path, [
        'projects/docs/src/app/docs/blocks/',
        'projects/docs/src/app/examples/',
        'blocks/',
      ]);
      break;
    case 'registry:lib':
      destBase = config.resolvedPaths.utils;
      rel = stripPrefix(file.path, ['projects/lk/src/lib/utils/', 'lib/utils/', 'utils/']);
      break;
    case 'registry:service':
      destBase = config.resolvedPaths.services;
      rel = stripPrefix(file.path, ['projects/lk/src/lib/services/', 'lib/services/', 'services/']);
      break;
    case 'registry:style':
    case 'registry:theme':
      destBase = config.resolvedPaths.tokens;
      rel = stripPrefix(file.path, ['projects/lk/src/lib/tokens/', 'lib/tokens/', 'tokens/']);
      break;
    default:
      destBase = config.resolvedPaths.components;
      rel = stripPrefix(file.path, ['src/']);
      break;
  }

  const fullPath = path.join(destBase, rel);
  return path.relative(cwd, fullPath).replace(/\\/g, '/');
}

function toImportSpecifier(
  fromFileAbs: string,
  targetAbs: string,
  aliasBase: string | undefined,
  aliasRootAbs: string
): string {
  if (aliasBase && aliasBase.startsWith('@/')) {
    const relFromRoot = path.relative(aliasRootAbs, targetAbs).replace(/\\/g, '/');
    if (!relFromRoot.startsWith('..')) {
      return relFromRoot ? `${aliasBase.replace(/\/$/, '')}/${relFromRoot}` : aliasBase.replace(/\/$/, '');
    }
  }

  let rel = path.relative(path.dirname(fromFileAbs), targetAbs).replace(/\\/g, '/');
  if (!rel.startsWith('.')) {
    rel = `./${rel}`;
  }
  return rel;
}

/**
 * Rewrites internal `angular.lk` / relative library imports in TypeScript source files
 * to match the target project's `components.json` aliases (or relative paths if aliases aren't used).
 */
export function transformImports(
  content: string,
  targetRelPath: string,
  config: ComponentsConfig
): string {
  if (!targetRelPath.endsWith('.ts')) {
    return content;
  }

  const project = new Project({ useInMemoryFileSystem: true });
  const sourceFile = project.createSourceFile('file.ts', content);
  const targetAbs = path.resolve(config.resolvedPaths.cwd, targetRelPath);

  const mappings: Array<{
    match: RegExp;
    resolve: (matchedPath: string) => string;
  }> = [
    {
      match: /(?:^|\/)(?:lib\/)?utils\/(.+)$/,
      resolve: (sub) =>
        toImportSpecifier(
          targetAbs,
          path.join(config.resolvedPaths.utils, sub),
          config.aliases.utils,
          config.resolvedPaths.utils
        ),
    },
    {
      match: /(?:^|\/)(?:lib\/)?services\/(.+)$/,
      resolve: (sub) =>
        toImportSpecifier(
          targetAbs,
          path.join(config.resolvedPaths.services, sub),
          config.aliases.services,
          config.resolvedPaths.services
        ),
    },
    {
      match: /(?:^|\/)(?:lib\/)?tokens\/(.+)$/,
      resolve: (sub) =>
        toImportSpecifier(
          targetAbs,
          path.join(config.resolvedPaths.tokens, sub),
          config.aliases.tokens,
          config.resolvedPaths.tokens
        ),
    },
    {
      match: /(?:^|\/)(?:lib\/)?components\/(.+)$/,
      resolve: (sub) =>
        toImportSpecifier(
          targetAbs,
          path.join(config.resolvedPaths.ui, sub),
          config.aliases.ui ?? `${config.aliases.components}/ui`,
          config.resolvedPaths.ui
        ),
    },
  ];

  for (const decl of sourceFile.getImportDeclarations()) {
    const specifier = decl.getModuleSpecifierValue();
    if (!specifier.startsWith('.') && specifier !== 'lk' && specifier !== '@buddhilive/lk') {
      continue;
    }

    // Rewrite `from 'lk'` / `from '@buddhilive/lk'` barrel imports if present in blocks/examples
    if (specifier === 'lk' || specifier === '@buddhilive/lk') {
      decl.setModuleSpecifier(config.aliases.ui ?? `${config.aliases.components}/ui`);
      continue;
    }

    for (const rule of mappings) {
      const m = specifier.match(rule.match);
      if (m?.[1]) {
        decl.setModuleSpecifier(rule.resolve(m[1]));
        break;
      }
    }
  }

  return sourceFile.getFullText();
}
