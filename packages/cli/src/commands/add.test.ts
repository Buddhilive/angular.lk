import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { runAdd } from './add.js';
import { runInit } from './init.js';

const tempDirs: string[] = [];

function setupWorkspaceWithRegistry(): { cwd: string; registryDir: string } {
  const root = path.join(os.tmpdir(), `lk-add-test-${Date.now()}-${Math.random().toString(36).slice(2)}`);
  tempDirs.push(root);

  const cwd = path.join(root, 'app');
  const registryDir = path.join(root, 'registry');
  mkdirSync(path.join(cwd, 'src/app'), { recursive: true });
  mkdirSync(registryDir, { recursive: true });

  writeFileSync(
    path.join(cwd, 'package.json'),
    JSON.stringify({ name: 'test-app', dependencies: { '@angular/core': '^22.3.0' } })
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

  writeFileSync(
    path.join(registryDir, 'custom-card.json'),
    JSON.stringify({
      name: 'custom-card',
      type: 'registry:ui',
      registryDependencies: ['button'],
      files: [
        {
          path: 'components/card/card.ts',
          type: 'registry:ui',
          content: "import { btn } from '../components/button/button';\nexport const card = btn;\n",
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

describe('lk add', () => {
  it('installs components, resolves registryDependencies, and rewrites imports', async () => {
    const { cwd, registryDir } = setupWorkspaceWithRegistry();
    process.env['REGISTRY_URL'] = registryDir;

    await runInit({ cwd, defaults: true, skipInstall: true });
    const result = await runAdd(['custom-card'], { cwd, yes: true, skipInstall: true });

    expect(result.created).toContain('src/app/components/ui/button/button.ts');
    expect(result.created).toContain('src/app/components/ui/card/card.ts');

    const btnContent = readFileSync(path.join(cwd, 'src/app/components/ui/button/button.ts'), 'utf8');
    expect(btnContent).toContain(`'@/lib/utils/cn'`);
  });

  it('skips modified files in --yes mode unless --overwrite is passed', async () => {
    const { cwd, registryDir } = setupWorkspaceWithRegistry();
    process.env['REGISTRY_URL'] = registryDir;

    await runInit({ cwd, defaults: true, skipInstall: true });
    await runAdd(['button'], { cwd, yes: true, skipInstall: true });

    const btnPath = path.join(cwd, 'src/app/components/ui/button/button.ts');
    writeFileSync(btnPath, '// local edit\n', 'utf8');

    const skippedRes = await runAdd(['button'], { cwd, yes: true, skipInstall: true });
    expect(skippedRes.skipped).toContain('src/app/components/ui/button/button.ts');
    expect(readFileSync(btnPath, 'utf8')).toBe('// local edit\n');

    const overwriteRes = await runAdd(['button'], {
      cwd,
      yes: true,
      overwrite: true,
      skipInstall: true,
    });
    expect(overwriteRes.updated).toContain('src/app/components/ui/button/button.ts');
    expect(existsSync(btnPath)).toBe(true);
  });
});
