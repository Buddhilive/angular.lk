import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { getPackageManager } from './get-package-manager.js';
import { getProjectInfo } from './get-project-info.js';
import { isSafeTarget } from './is-safe-target.js';

const tempDirs: string[] = [];

function createTempDir(prefix: string): string {
  const dir = mkdtempSync(path.join(os.tmpdir(), prefix));
  tempDirs.push(dir);
  return dir;
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop();
    if (dir) rmSync(dir, { recursive: true, force: true });
  }
});

describe('isSafeTarget', () => {
  const cwd = path.resolve('/tmp/workspace');

  it('allows relative paths inside cwd', () => {
    expect(isSafeTarget('src/app/ui/button.ts', cwd)).toBe(true);
    expect(isSafeTarget('src/app/[...slug]/page.ts', cwd)).toBe(true);
  });

  it('rejects path traversal, null bytes, encoded traversal, and absolute paths', () => {
    expect(isSafeTarget('../outside.ts', cwd)).toBe(false);
    expect(isSafeTarget('src/../../outside.ts', cwd)).toBe(false);
    expect(isSafeTarget('%2e%2e/outside.ts', cwd)).toBe(false);
    expect(isSafeTarget('%252e%252e/outside.ts', cwd)).toBe(false);
    expect(isSafeTarget('src/file.ts\0.png', cwd)).toBe(false);
    expect(isSafeTarget('/etc/passwd', cwd)).toBe(false);
    expect(isSafeTarget('C:\\Windows\\System32\\cmd.exe', cwd)).toBe(false);
  });
});

describe('getPackageManager', () => {
  it('detects pnpm, yarn, bun, and defaults to npm', () => {
    const pnpmDir = createTempDir('lk-pm-pnpm-');
    writeFileSync(path.join(pnpmDir, 'pnpm-lock.yaml'), '');
    expect(getPackageManager(pnpmDir)).toBe('pnpm');

    const yarnDir = createTempDir('lk-pm-yarn-');
    writeFileSync(path.join(yarnDir, 'yarn.lock'), '');
    expect(getPackageManager(yarnDir)).toBe('yarn');

    const bunDir = createTempDir('lk-pm-bun-');
    writeFileSync(path.join(bunDir, 'bun.lock'), '');
    expect(getPackageManager(bunDir)).toBe('bun');

    const npmDir = createTempDir('lk-pm-npm-');
    writeFileSync(path.join(npmDir, 'package.json'), '{}');
    expect(getPackageManager(npmDir)).toBe('npm');
  });
});

describe('getProjectInfo', () => {
  it('detects single-app Angular workspace with tsconfig paths and styles.css', () => {
    const dir = createTempDir('lk-ng-single-');
    mkdirSync(path.join(dir, 'src/app'), { recursive: true });
    writeFileSync(
      path.join(dir, 'package.json'),
      JSON.stringify({ dependencies: { '@angular/core': '^22.3.0' } })
    );
    writeFileSync(
      path.join(dir, 'tsconfig.json'),
      `{
        // comment
        "compilerOptions": {
          "baseUrl": "./",
          "paths": { "@/*": ["src/app/*"] }
        }
      }`
    );
    writeFileSync(path.join(dir, 'src/styles.css'), '@import "tailwindcss";\n');

    const info = getProjectInfo(dir);
    expect(info.angularVersion).toBe('^22.3.0');
    expect(info.hasPathAliases).toBe(true);
    expect(info.tsconfigPaths['@/*']).toEqual(['src/app/*']);
    expect(info.tailwindCssPath).toBe(path.join(dir, 'src/styles.css'));
  });

  it('detects multi-project angular.json and selects specified project', () => {
    const dir = createTempDir('lk-ng-multi-');
    mkdirSync(path.join(dir, 'projects/admin/src'), { recursive: true });
    writeFileSync(
      path.join(dir, 'package.json'),
      JSON.stringify({ dependencies: { '@angular/core': '^22.0.0' } })
    );
    writeFileSync(
      path.join(dir, 'angular.json'),
      JSON.stringify({
        projects: {
          web: { projectType: 'application', root: 'projects/web', sourceRoot: 'projects/web/src' },
          admin: {
            projectType: 'application',
            root: 'projects/admin',
            sourceRoot: 'projects/admin/src',
            architect: {
              build: { options: { styles: ['projects/admin/src/styles.css'] } },
            },
          },
        },
      })
    );
    writeFileSync(path.join(dir, 'projects/admin/src/styles.css'), '@import "tailwindcss";\n');

    const info = getProjectInfo(dir, 'admin');
    expect(info.activeProject?.name).toBe('admin');
    expect(info.sourceRoot).toBe(path.join(dir, 'projects/admin/src'));
    expect(info.tailwindCssPath).toBe(path.join(dir, 'projects/admin/src/styles.css'));
  });
});
