import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

export type PackageManager = 'pnpm' | 'npm' | 'yarn' | 'bun';

/**
 * Detects the workspace package manager from lockfiles and `packageManager` field,
 * walking up to the nearest workspace root if needed.
 */
export function getPackageManager(cwd: string): PackageManager {
  let current = path.resolve(cwd);

  while (true) {
    if (existsSync(path.join(current, 'pnpm-lock.yaml')) || existsSync(path.join(current, 'pnpm-workspace.yaml'))) {
      return 'pnpm';
    }
    if (existsSync(path.join(current, 'bun.lockb')) || existsSync(path.join(current, 'bun.lock'))) {
      return 'bun';
    }
    if (existsSync(path.join(current, 'yarn.lock'))) {
      return 'yarn';
    }
    if (existsSync(path.join(current, 'package-lock.json'))) {
      return 'npm';
    }

    const pkgPath = path.join(current, 'package.json');
    if (existsSync(pkgPath)) {
      try {
        const pkg = JSON.parse(readFileSync(pkgPath, 'utf8')) as { packageManager?: string };
        if (pkg.packageManager?.startsWith('pnpm')) return 'pnpm';
        if (pkg.packageManager?.startsWith('yarn')) return 'yarn';
        if (pkg.packageManager?.startsWith('bun')) return 'bun';
        if (pkg.packageManager?.startsWith('npm')) return 'npm';
      } catch {
        // Ignore malformed package.json during detection.
      }
    }

    const parent = path.dirname(current);
    if (parent === current) {
      break;
    }
    current = parent;
  }

  return 'npm';
}

export function getInstallCommandArgs(pm: PackageManager, packages: string[], isDev = false): string[] {
  switch (pm) {
    case 'pnpm':
      return ['add', ...(isDev ? ['-D'] : []), ...packages];
    case 'yarn':
      return ['add', ...(isDev ? ['--dev'] : []), ...packages];
    case 'bun':
      return ['add', ...(isDev ? ['-d'] : []), ...packages];
    case 'npm':
    default:
      return ['install', ...(isDev ? ['--save-dev'] : []), ...packages];
  }
}
