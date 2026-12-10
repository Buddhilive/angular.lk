import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { afterEach, describe, expect, it } from 'vitest';
import { createServer } from './index.js';

const tempDirs: string[] = [];

function setupMcpFixture(): { cwd: string; registryDir: string } {
  const root = path.join(os.tmpdir(), `lk-mcp-test-${Date.now()}-${Math.random().toString(36).slice(2)}`);
  tempDirs.push(root);

  const cwd = path.join(root, 'app');
  const registryDir = path.join(root, 'registry');
  mkdirSync(cwd, { recursive: true });
  mkdirSync(registryDir, { recursive: true });

  writeFileSync(path.join(cwd, 'pnpm-lock.yaml'), '');
  writeFileSync(
    path.join(cwd, 'components.json'),
    JSON.stringify({
      style: 'vega',
      tailwind: { css: 'src/styles.css', baseColor: 'neutral', cssVariables: true },
      iconLibrary: '@lucide/angular',
      aliases: { components: '@/components', utils: '@/lib/utils' },
    })
  );

  const items = [
    { name: 'button', type: 'registry:ui', description: 'Button component' },
    { name: 'login-01', type: 'registry:block', description: 'Login block' },
  ];
  writeFileSync(path.join(registryDir, 'index.json'), JSON.stringify({ name: 'test', items }));
  for (const item of items) {
    writeFileSync(
      path.join(registryDir, `${item.name}.json`),
      JSON.stringify({
        ...item,
        files: [{ path: `components/${item.name}.ts`, type: item.type, content: 'export class Test {}' }],
      })
    );
  }

  return { cwd, registryDir };
}

afterEach(() => {
  delete process.env['REGISTRY_URL'];
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop();
    if (dir) rmSync(dir, { recursive: true, force: true });
  }
});

describe('lk mcp', () => {
  it('exposes all 7 tools and handles queries + errors cleanly', async () => {
    const { cwd, registryDir } = setupMcpFixture();
    process.env['REGISTRY_URL'] = registryDir;

    const server = createServer(cwd);
    const client = new Client({ name: 'test-client', version: '1.0.0' });
    const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();

    await Promise.all([
      server.connect(serverTransport),
      client.connect(clientTransport),
    ]);

    const tools = await client.listTools();
    expect(tools.tools.map((t) => t.name).sort()).toEqual([
      'get_add_command_for_items',
      'get_audit_checklist',
      'get_item_examples_from_registries',
      'get_project_registries',
      'list_items_in_registries',
      'search_items_in_registries',
      'view_items_in_registries',
    ]);

    const regRes = await client.callTool({ name: 'get_project_registries', arguments: {} });
    expect(regRes.isError).toBeFalsy();
    expect(JSON.stringify(regRes.content)).toContain('@buddhilive');

    const listRes = await client.callTool({ name: 'list_items_in_registries', arguments: {} });
    expect(JSON.stringify(listRes.content)).toContain('button');

    const searchRes = await client.callTool({
      name: 'search_items_in_registries',
      arguments: { query: 'button' },
    });
    expect(JSON.stringify(searchRes.content)).toContain('button');

    const viewRes = await client.callTool({
      name: 'view_items_in_registries',
      arguments: { items: ['button'] },
    });
    expect(JSON.stringify(viewRes.content)).toContain('export class Test');

    const exRes = await client.callTool({
      name: 'get_item_examples_from_registries',
      arguments: { query: 'login' },
    });
    expect(JSON.stringify(exRes.content)).toContain('login-01');

    const addCmdRes = await client.callTool({
      name: 'get_add_command_for_items',
      arguments: { items: ['button', 'dialog'] },
    });
    expect(JSON.stringify(addCmdRes.content)).toContain('pnpm dlx @buddhilive/cli add button dialog');

    const auditRes = await client.callTool({ name: 'get_audit_checklist', arguments: {} });
    expect(JSON.stringify(auditRes.content)).toContain('Post-Install Audit Checklist');

    const errRes = await client.callTool({
      name: 'view_items_in_registries',
      arguments: { items: ['does-not-exist'] },
    });
    expect(errRes.isError).toBe(true);

    await client.close();
  });
});
