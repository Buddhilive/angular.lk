import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import prompts from 'prompts';
import { afterEach, describe, expect, it } from 'vitest';
import { runAdd } from './add.js';
import { runInit } from './init.js';
import { runUpdate } from './update.js';

const tempDirs: string[] = [];

function setupWorkspace(): { cwd: string; registryDir: string } {
  const root = path.join(os.tmpdir(), `lk-update-test-${Date.now()}-${Math.random().toString(36).slice(2)}`);
  tempDirs.push(root);

  const cwd = path.join(root, 'app');
  const registryDir = path.join(root, 'registry');
  mkdirSync(path.join(cwd, 'src/app'), { recursive: true });
  mkdirSync(registryDir, { recursive: true });

  writeFileSync(
    path.join(cwd, 'package.json'),
    JSON.stringify({ name: 'update-app', dependencies: { '@angular/core': '^22.3.0' } })
  );
  writeFileSync(
    path.join(cwd, 'tsconfig.json'),
    JSON.stringify({ compilerOptions: { baseUrl: './', paths: { '@/*': ['src/app/*'] } } })
  );
  writeFileSync(path.join(cwd, 'src/styles.css'), '@import "tailwindcss";\n');

  for (const name of ['alert', 'button']) {
    writeFileSync(
      path.join(registryDir, `${name}.json`),
      JSON.stringify({
        name,
        type: 'registry:ui',
        files: [
          {
            path: `components/${name}/${name}.ts`,
            type: 'registry:ui',
            content: `export const ${name}Version = 1;\n`,
          },
        ],
      })
    );
  }

  return { cwd, registryDir };
}

afterEach(() => {
  delete process.env['REGISTRY_URL'];
  prompts.inject([]);
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop();
    if (dir) rmSync(dir, { recursive: true, force: true });
  }
});

describe('lk update', () => {
  it('asks one by one to replace modified components and preserves declined ones', async () => {
    const { cwd, registryDir } = setupWorkspace();
    process.env['REGISTRY_URL'] = registryDir;

    await runInit({ cwd, defaults: true, skipInstall: true });
    await runAdd(['alert', 'button'], { cwd, yes: true, skipInstall: true });

    // Upstream updates both alert and button to version 2
    for (const name of ['alert', 'button']) {
      writeFileSync(
        path.join(registryDir, `${name}.json`),
        JSON.stringify({
          name,
          type: 'registry:ui',
          files: [
            {
              path: `components/${name}/${name}.ts`,
              type: 'registry:ui',
              content: `export const ${name}Version = 2;\n`,
            },
          ],
        })
      );
    }

    // Accept alert, decline button
    prompts.inject([true, false]);
    const res = await runUpdate([], { cwd, skipInstall: true });

    expect(res.checked).toEqual(['alert', 'button']);
    expect(res.updated).toEqual(['alert']);
    expect(res.skipped).toEqual(['button']);

    const alertContent = readFileSync(path.join(cwd, 'src/app/components/ui/alert/alert.ts'), 'utf8');
    const buttonContent = readFileSync(path.join(cwd, 'src/app/components/ui/button/button.ts'), 'utf8');
    expect(alertContent).toContain('alertVersion = 2');
    expect(buttonContent).toContain('buttonVersion = 1');
  });

  it('runs update workflow when lk init is invoked in an already initialized repo', async () => {
    const { cwd, registryDir } = setupWorkspace();
    process.env['REGISTRY_URL'] = registryDir;

    await runInit({ cwd, defaults: true, skipInstall: true });
    await runAdd(['alert'], { cwd, yes: true, skipInstall: true });

    writeFileSync(
      path.join(registryDir, 'alert.json'),
      JSON.stringify({
        name: 'alert',
        type: 'registry:ui',
        files: [
          {
            path: 'components/alert/alert.ts',
            type: 'registry:ui',
            content: 'export const alertVersion = 3;\n',
          },
        ],
      })
    );

    // Choose 'update', then confirm replacing 'alert'
    prompts.inject(['update', true]);
    await runInit({ cwd, skipInstall: true });

    const alertContent = readFileSync(path.join(cwd, 'src/app/components/ui/alert/alert.ts'), 'utf8');
    expect(alertContent).toContain('alertVersion = 3');
  });
});
