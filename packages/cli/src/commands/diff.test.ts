import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { runAdd } from './add.js';
import { runDiff } from './diff.js';
import { runInit } from './init.js';

const tempDirs: string[] = [];

function setupWorkspace(): { cwd: string; registryDir: string } {
  const root = path.join(os.tmpdir(), `lk-diff-test-${Date.now()}-${Math.random().toString(36).slice(2)}`);
  tempDirs.push(root);

  const cwd = path.join(root, 'app');
  const registryDir = path.join(root, 'registry');
  mkdirSync(path.join(cwd, 'src/app'), { recursive: true });
  mkdirSync(registryDir, { recursive: true });

  writeFileSync(
    path.join(cwd, 'package.json'),
    JSON.stringify({ name: 'diff-app', dependencies: { '@angular/core': '^22.3.0' } })
  );
  writeFileSync(
    path.join(cwd, 'tsconfig.json'),
    JSON.stringify({ compilerOptions: { baseUrl: './', paths: { '@/*': ['src/app/*'] } } })
  );
  writeFileSync(path.join(cwd, 'src/styles.css'), '@import "tailwindcss";\n');

  writeFileSync(
    path.join(registryDir, 'button.json'),
    JSON.stringify({
      name: 'button',
      type: 'registry:ui',
      files: [
        {
          path: 'components/button/button.ts',
          type: 'registry:ui',
          content: "import { cn } from '../../utils/cn';\nexport const btn = cn('px-4');\n",
        },
      ],
    })
  );

  return { cwd, registryDir };
}

afterEach(() => {
  delete process.env['REGISTRY_URL'];
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop();
    if (dir) rmSync(dir, { recursive: true, force: true });
  }
});

describe('lk diff', () => {
  it('reports zero diffs on freshly installed component with rewritten aliases', async () => {
    const { cwd, registryDir } = setupWorkspace();
    process.env['REGISTRY_URL'] = registryDir;

    await runInit({ cwd, defaults: true, skipInstall: true });
    await runAdd(['button'], { cwd, yes: true, skipInstall: true });

    const diffs = await runDiff('button', { cwd });
    expect(diffs).toHaveLength(0);
  });

  it('reports line-level diff when local component is modified', async () => {
    const { cwd, registryDir } = setupWorkspace();
    process.env['REGISTRY_URL'] = registryDir;

    await runInit({ cwd, defaults: true, skipInstall: true });
    await runAdd(['button'], { cwd, yes: true, skipInstall: true });

    const btnPath = path.join(cwd, 'src/app/components/ui/button/button.ts');
    writeFileSync(btnPath, "import { cn } from '@/lib/utils/cn';\nexport const btn = cn('px-8');\n");

    const diffs = await runDiff('button', { cwd });
    expect(diffs).toHaveLength(1);
    expect(diffs[0]?.patch).toContain("-export const btn = cn('px-4');");
    expect(diffs[0]?.patch).toContain("+export const btn = cn('px-8');");
  });

  it('throws when component is not installed locally', async () => {
    const { cwd, registryDir } = setupWorkspace();
    process.env['REGISTRY_URL'] = registryDir;

    await runInit({ cwd, defaults: true, skipInstall: true });
    await expect(runDiff('button', { cwd })).rejects.toThrow(/not installed locally/i);
  });
});
