import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { runBuild } from './build.js';

const tempDirs: string[] = [];

function makeRegistryRepo(): string {
  const dir = path.join(os.tmpdir(), `lk-build-test-${Date.now()}-${Math.random().toString(36).slice(2)}`);
  tempDirs.push(dir);
  mkdirSync(path.join(dir, 'src/button'), { recursive: true });
  writeFileSync(path.join(dir, 'src/button/button.ts'), 'export class LkButton {}\n');
  return dir;
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop();
    if (dir) rmSync(dir, { recursive: true, force: true });
  }
});

describe('lk build', () => {
  it('compiles registry.json into <name>.json and index.json', async () => {
    const cwd = makeRegistryRepo();
    writeFileSync(
      path.join(cwd, 'registry.json'),
      JSON.stringify({
        name: 'test-registry',
        items: [
          {
            name: 'button',
            type: 'registry:ui',
            description: 'A button component',
            files: [{ path: 'src/button/button.ts', type: 'registry:ui' }],
          },
        ],
      })
    );

    const res = await runBuild({ cwd, output: 'dist/r' });
    expect(res.itemCount).toBe(1);
    expect(existsSync(path.join(cwd, 'dist/r/index.json'))).toBe(true);
    expect(existsSync(path.join(cwd, 'dist/r/button.json'))).toBe(true);

    const compiled = JSON.parse(readFileSync(path.join(cwd, 'dist/r/button.json'), 'utf8'));
    expect(compiled.files[0].content).toContain('export class LkButton');
  });

  it('throws when a referenced source file is missing', async () => {
    const cwd = makeRegistryRepo();
    writeFileSync(
      path.join(cwd, 'registry.json'),
      JSON.stringify({
        name: 'test-registry',
        items: [
          {
            name: 'missing',
            type: 'registry:ui',
            files: [{ path: 'src/does-not-exist.ts', type: 'registry:ui' }],
          },
        ],
      })
    );

    await expect(runBuild({ cwd, output: 'dist/r' })).rejects.toThrow(/does not exist/i);
  });
});
