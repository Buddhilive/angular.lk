import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { execa } from 'execa';
import validateNpmPackageName from 'validate-npm-package-name';
import { RegistryError } from '../registry/errors.js';
import { getInstallCommandArgs, getPackageManager } from '../utils/get-package-manager.js';

function extractPackageName(spec: string): string {
  if (spec.startsWith('@')) {
    const secondAt = spec.indexOf('@', 1);
    return secondAt === -1 ? spec : spec.slice(0, secondAt);
  }
  const atIndex = spec.indexOf('@');
  return atIndex === -1 ? spec : spec.slice(0, atIndex);
}

export function validateDependencySpecs(specs: string[]): void {
  for (const spec of specs) {
    const pkgName = extractPackageName(spec.trim());
    const result = validateNpmPackageName(pkgName);
    if (!result.validForNewPackages && !result.validForOldPackages) {
      throw new RegistryError(`Invalid npm package name: "${spec}".`, {
        code: 'INVALID_PACKAGE_NAME',
        suggestion: 'Verify the dependency list in the registry item.',
      });
    }
  }
}

function getInstalledPackages(cwd: string): Set<string> {
  const pkgPath = path.join(cwd, 'package.json');
  if (!existsSync(pkgPath)) return new Set();
  try {
    const pkg = JSON.parse(readFileSync(pkgPath, 'utf8')) as {
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
    };
    return new Set([
      ...Object.keys(pkg.dependencies ?? {}),
      ...Object.keys(pkg.devDependencies ?? {}),
    ]);
  } catch {
    return new Set();
  }
}

export async function updateDependencies(
  dependencies: string[],
  devDependencies: string[],
  options: { cwd: string; skipInstall?: boolean }
): Promise<{ installed: string[]; skipped: string[] }> {
  const uniqueDeps = [...new Set(dependencies.filter(Boolean))];
  const uniqueDevDeps = [...new Set(devDependencies.filter(Boolean))];

  validateDependencySpecs([...uniqueDeps, ...uniqueDevDeps]);

  const existing = getInstalledPackages(options.cwd);
  const missingDeps = uniqueDeps.filter((d) => !existing.has(extractPackageName(d)));
  const missingDevDeps = uniqueDevDeps.filter((d) => !existing.has(extractPackageName(d)));

  if (options.skipInstall || (missingDeps.length === 0 && missingDevDeps.length === 0)) {
    return {
      installed: [],
      skipped: [...uniqueDeps, ...uniqueDevDeps],
    };
  }

  const pm = getPackageManager(options.cwd);

  if (missingDeps.length > 0) {
    const args = getInstallCommandArgs(pm, missingDeps, false);
    await execa(pm, args, { cwd: options.cwd, stdio: 'pipe' });
  }

  if (missingDevDeps.length > 0) {
    const args = getInstallCommandArgs(pm, missingDevDeps, true);
    await execa(pm, args, { cwd: options.cwd, stdio: 'pipe' });
  }

  return {
    installed: [...missingDeps, ...missingDevDeps],
    skipped: [...uniqueDeps, ...uniqueDevDeps].filter(
      (d) => !missingDeps.includes(d) && !missingDevDeps.includes(d)
    ),
  };
}
