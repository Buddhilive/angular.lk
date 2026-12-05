import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { runInit } from './init.js';

const tempDirs: string[] = [];

function makeAngularWorkspace(multiProject = false): string {
  const dir = path.join(os.tmpdir(), `lk-init-test-${Date.now()}-${Math.random().toString(36).slice(2)}`);
  tempDirs.push(dir);

  if (multiProject) {
    mkdirSync(path.join(dir, 'projects/web/src/app'), { recursive: true });
    mkdirSync(path.join(dir, 'projects/admin/src/app'), { recursive: true });
    writeFileSync(
      path.join(dir, 'package.json'),
      JSON.stringify({ name: 'multi-ws', dependencies: { '@angular/core': '^22.3.0' } })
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
            architect: { build: { options: { styles: ['projects/admin/src/styles.css'] } } },
          },
        },
      })
    );
    writeFileSync(path.join(dir, 'projects/admin/src/styles.css'), '@import "tailwindcss";\n');
  } else {
    mkdirSync(path.join(dir, 'src/app'), { recursive: true });
    writeFileSync(
      path.join(dir, 'package.json'),
      JSON.stringify({ name: 'single-app', dependencies: { '@angular/core': '^22.3.0' } })
    );
    writeFileSync(
      path.join(dir, 'tsconfig.json'),
      JSON.stringify({ compilerOptions: { baseUrl: './', paths: { '@/*': ['src/app/*'] } } })
    );
    writeFileSync(path.join(dir, 'src/styles.css'), '@import "tailwindcss";\n');
  }

  return dir;
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop();
    if (dir) rmSync(dir, { recursive: true, force: true });
  }
});

describe('lk init', () => {
  it('initializes a single-app Angular workspace with --defaults and --skip-install', async () => {
    const cwd = makeAngularWorkspace(false);
    const config = await runInit({ cwd, defaults: true, skipInstall: true });

    expect(config.style).toBe('vega');
    expect(config.tailwind.baseColor).toBe('neutral');
    expect(existsSync(path.join(cwd, 'components.json'))).toBe(true);
    expect(existsSync(path.join(cwd, 'src/app/lib/utils/cn.ts'))).toBe(true);

    const styles = readFileSync(path.join(cwd, 'src/styles.css'), 'utf8');
    expect(styles).toContain(':root');
    expect(styles).toContain('oklch(');
    expect(styles).toContain('@theme inline');
  });

  it('targets a specific project in a multi-project angular.json workspace', async () => {
    const cwd = makeAngularWorkspace(true);
    const config = await runInit({
      cwd,
      project: 'admin',
      defaults: true,
      skipInstall: true,
      baseColor: 'slate',
    });

    expect(config.tailwind.css).toBe('projects/admin/src/styles.css');
    expect(existsSync(path.join(cwd, 'projects/admin/src/app/lib/utils/cn.ts'))).toBe(true);
  });

  it('throws when components.json exists without --force', async () => {
    const cwd = makeAngularWorkspace(false);
    await runInit({ cwd, defaults: true, skipInstall: true });
    await expect(runInit({ cwd, defaults: true, skipInstall: true })).rejects.toThrow(
      /already exists/i
    );
  });

  it('throws when run outside an Angular project', async () => {
    const dir = path.join(os.tmpdir(), `lk-non-ng-${Date.now()}`);
    tempDirs.push(dir);
    mkdirSync(dir, { recursive: true });
    writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ name: 'plain-node' }));

    await expect(runInit({ cwd: dir, defaults: true, skipInstall: true })).rejects.toThrow(
      /@angular\/core/i
    );
  });
});
