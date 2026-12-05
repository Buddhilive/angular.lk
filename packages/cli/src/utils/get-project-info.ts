import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { RegistryError } from '../registry/errors.js';
import { getPackageManager, type PackageManager } from './get-package-manager.js';

export interface AngularProjectEntry {
  name: string;
  projectType: 'application' | 'library';
  root: string;
  sourceRoot: string;
  styles: string[];
  tsConfig?: string;
}

export interface ProjectInfo {
  cwd: string;
  angularVersion: string | null;
  packageManager: PackageManager;
  projects: AngularProjectEntry[];
  activeProject: AngularProjectEntry | null;
  sourceRoot: string;
  tailwindCssPath: string | null;
  tsconfigPath: string | null;
  tsconfigPaths: Record<string, string[]>;
  tsconfigBaseUrl: string | null;
  hasPathAliases: boolean;
}

/**
 * Strips // and /* *\/ comments and trailing commas from JSONC (like tsconfig.json).
 */
export function parseJsonc<T = Record<string, unknown>>(content: string): T {
  const withoutComments = content
    .replace(/\\"|"(?:\\"|[^"])*"|(\/\/.*|\/\*[\s\S]*?\*\/)/g, (m, g) => (g ? '' : m))
    .replace(/,\s*([}\]])/g, '$1');
  return JSON.parse(withoutComments) as T;
}

function readPackageJson(cwd: string): Record<string, unknown> | null {
  const pkgPath = path.join(cwd, 'package.json');
  if (!existsSync(pkgPath)) return null;
  try {
    return JSON.parse(readFileSync(pkgPath, 'utf8')) as Record<string, unknown>;
  } catch {
    return null;
  }
}

function findWorkspaceRoot(startCwd: string): string {
  let current = path.resolve(startCwd);
  while (true) {
    if (existsSync(path.join(current, 'angular.json')) || existsSync(path.join(current, 'package.json'))) {
      return current;
    }
    const parent = path.dirname(current);
    if (parent === current) return path.resolve(startCwd);
    current = parent;
  }
}

function readTsConfigPaths(
  tsconfigFile: string
): { paths: Record<string, string[]>; baseUrl: string | null } {
  if (!existsSync(tsconfigFile)) {
    return { paths: {}, baseUrl: null };
  }
  try {
    const parsed = parseJsonc<{
      extends?: string;
      compilerOptions?: { paths?: Record<string, string[]>; baseUrl?: string };
    }>(readFileSync(tsconfigFile, 'utf8'));

    let parentResult: { paths: Record<string, string[]>; baseUrl: string | null } = {
      paths: {},
      baseUrl: null,
    };

    if (parsed.extends && parsed.extends.startsWith('.')) {
      const parentFile = path.resolve(path.dirname(tsconfigFile), parsed.extends);
      const resolvedParent = existsSync(parentFile)
        ? parentFile
        : existsSync(`${parentFile}.json`)
          ? `${parentFile}.json`
          : null;
      if (resolvedParent) {
        parentResult = readTsConfigPaths(resolvedParent);
      }
    }

    return {
      paths: { ...parentResult.paths, ...(parsed.compilerOptions?.paths ?? {}) },
      baseUrl: parsed.compilerOptions?.baseUrl ?? parentResult.baseUrl,
    };
  } catch {
    return { paths: {}, baseUrl: null };
  }
}

export function getProjectInfo(cwd: string, projectName?: string): ProjectInfo {
  const resolvedCwd = path.resolve(cwd);
  const workspaceRoot = findWorkspaceRoot(resolvedCwd);
  const pkg = readPackageJson(workspaceRoot) ?? readPackageJson(resolvedCwd);

  if (!pkg) {
    throw new RegistryError(`No package.json found in ${resolvedCwd}.`, {
      code: 'WORKSPACE_ERROR',
      suggestion: 'Run this command inside an Angular project directory.',
    });
  }

  const deps = {
    ...((pkg['dependencies'] as Record<string, string> | undefined) ?? {}),
    ...((pkg['devDependencies'] as Record<string, string> | undefined) ?? {}),
  };
  const angularVersion = deps['@angular/core'] ?? null;

  if (!angularVersion) {
    throw new RegistryError('Could not detect @angular/core in package.json.', {
      code: 'WORKSPACE_ERROR',
      suggestion: 'angular.lk requires an Angular 19+ standalone project.',
    });
  }

  const projects: AngularProjectEntry[] = [];
  const angularJsonPath = path.join(workspaceRoot, 'angular.json');

  if (existsSync(angularJsonPath)) {
    try {
      const angularJson = JSON.parse(readFileSync(angularJsonPath, 'utf8')) as {
        defaultProject?: string;
        projects?: Record<
          string,
          {
            projectType?: 'application' | 'library';
            root?: string;
            sourceRoot?: string;
            architect?: {
              build?: {
                options?: {
                  styles?: Array<string | { input: string }>;
                  tsConfig?: string;
                };
              };
            };
          }
        >;
      };

      for (const [name, entry] of Object.entries(angularJson.projects ?? {})) {
        const root = entry.root ?? '';
        const sourceRoot = entry.sourceRoot ?? (root ? path.posix.join(root, 'src') : 'src');
        const rawStyles = entry.architect?.build?.options?.styles ?? [];
        const styles = rawStyles
          .map((s) => (typeof s === 'string' ? s : s.input))
          .filter(Boolean);

        projects.push({
          name,
          projectType: entry.projectType ?? 'application',
          root,
          sourceRoot,
          styles,
          tsConfig: entry.architect?.build?.options?.tsConfig,
        });
      }
    } catch {
      // Fall back to single-app defaults if angular.json is unreadable.
    }
  }

  let activeProject: AngularProjectEntry | null = null;
  if (projectName) {
    activeProject = projects.find((p) => p.name === projectName) ?? null;
    if (!activeProject) {
      throw new RegistryError(`Angular project "${projectName}" not found in angular.json.`, {
        code: 'WORKSPACE_ERROR',
        suggestion: `Available projects: ${projects.map((p) => p.name).join(', ') || 'none'}`,
      });
    }
  } else if (projects.length > 0) {
    activeProject =
      projects.find((p) => p.projectType === 'application') ?? projects[0];
  }

  const sourceRoot = activeProject
    ? path.resolve(workspaceRoot, activeProject.sourceRoot)
    : existsSync(path.join(resolvedCwd, 'src'))
      ? path.join(resolvedCwd, 'src')
      : resolvedCwd;

  const candidateTsConfigs = [
    activeProject?.tsConfig ? path.resolve(workspaceRoot, activeProject.tsConfig) : null,
    path.join(resolvedCwd, 'tsconfig.app.json'),
    path.join(resolvedCwd, 'tsconfig.json'),
    path.join(workspaceRoot, 'tsconfig.json'),
  ].filter((p): p is string => Boolean(p && existsSync(p)));

  const tsconfigPath = candidateTsConfigs[0] ?? null;
  const { paths: tsconfigPaths, baseUrl: tsconfigBaseUrl } = tsconfigPath
    ? readTsConfigPaths(tsconfigPath)
    : { paths: {}, baseUrl: null };

  const candidateStyles = [
    ...(activeProject?.styles.map((s) => path.resolve(workspaceRoot, s)) ?? []),
    path.join(sourceRoot, 'styles.css'),
    path.join(sourceRoot, 'styles.scss'),
    path.join(resolvedCwd, 'src/styles.css'),
  ];

  const tailwindCssPath = candidateStyles.find((p) => existsSync(p)) ?? null;

  return {
    cwd: workspaceRoot,
    angularVersion,
    packageManager: getPackageManager(resolvedCwd),
    projects,
    activeProject,
    sourceRoot,
    tailwindCssPath,
    tsconfigPath,
    tsconfigPaths,
    tsconfigBaseUrl,
    hasPathAliases: Object.keys(tsconfigPaths).length > 0,
  };
}
