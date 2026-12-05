import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { runSearch } from './search.js';
import { runView } from './view.js';

const tempDirs: string[] = [];

function setupRegistry(): string {
  const dir = path.join(os.tmpdir(), `lk-sv-test-${Date.now()}-${Math.random().toString(36).slice(2)}`);
  tempDirs.push(dir);
  mkdirSync(dir, { recursive: true });

  const items = [
    { name: 'button', type: 'registry:ui', description: 'Button directive' },
    { name: 'dialog', type: 'registry:ui', description: 'Native dialog modal' },
    { name: 'card', type: 'registry:ui', description: 'Card container', dependencies: ['clsx'] },
  ];

  writeFileSync(
    path.join(dir, 'index.json'),
    JSON.stringify({ name: 'test', items })
  );

  for (const item of items) {
    writeFileSync(
      path.join(dir, `${item.name}.json`),
      JSON.stringify({
        ...item,
        files: [{ path: `components/${item.name}/${item.name}.ts`, type: item.type, content: '' }],
      })
    );
  }

  return dir;
}

afterEach(() => {
  delete process.env['REGISTRY_URL'];
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop();
    if (dir) rmSync(dir, { recursive: true, force: true });
  }
});

describe('lk search & lk view', () => {
  it('searches and paginates registry items', async () => {
    const regDir = setupRegistry();
    process.env['REGISTRY_URL'] = regDir;

    const page1 = await runSearch({ cwd: regDir, limit: 2, offset: 0 });
    expect(page1.items).toHaveLength(2);
    expect(page1.pagination.hasMore).toBe(true);

    const filtered = await runSearch({ cwd: regDir, query: 'dialog' });
    expect(filtered.items.map((i) => i.name)).toEqual(['dialog']);
  });

  it('views full item metadata', async () => {
    const regDir = setupRegistry();
    process.env['REGISTRY_URL'] = regDir;

    const viewed = await runView(['card'], { cwd: regDir });
    expect(viewed[0]?.name).toBe('card');
    expect(viewed[0]?.dependencies).toEqual(['clsx']);
    expect(viewed[0]?.files?.[0]?.path).toBe('components/card/card.ts');
  });
});
