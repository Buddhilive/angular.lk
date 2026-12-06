import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import pkg from '../../package.json' with { type: 'json' };
import fuzzysort from 'fuzzysort';
import { z } from 'zod';
import { fetchRegistryIndex, fetchRegistryItem, getDefaultRegistryUrl } from '../registry/api.js';
import { RegistryError } from '../registry/errors.js';
import type { RegistryIndexItem } from '../schema/index.js';
import { getConfig } from '../utils/get-config.js';
import {
  AUDIT_CHECKLIST,
  formatAddCommand,
  formatRegistryItems,
  formatSearchResults,
} from './utils.js';

function textResult(text: string) {
  return { content: [{ type: 'text' as const, text }] };
}

function errorResult(error: unknown) {
  if (error instanceof RegistryError) {
    const msg = error.suggestion ? `${error.message}\n\nSuggestion: ${error.suggestion}` : error.message;
    return { content: [{ type: 'text' as const, text: msg }], isError: true };
  }
  return {
    content: [
      {
        type: 'text' as const,
        text: error instanceof Error ? error.message : String(error),
      },
    ],
    isError: true,
  };
}

export function createServer(defaultCwd: string = process.cwd()): McpServer {
  const server = new McpServer(
    {
      name: 'angular-lk',
      version: pkg.version,
    },
    {
      capabilities: {
        tools: { listChanged: false },
      },
    }
  );

  server.tool(
    'get_project_registries',
    'Get configured component registries from components.json in the workspace',
    { cwd: z.string().optional() },
    async ({ cwd }) => {
      try {
        const targetCwd = cwd ?? defaultCwd;
        const config = getConfig(targetCwd);
        const registries: Record<string, string> = {
          '@buddhilive': `${getDefaultRegistryUrl().replace(/\/$/, '')}/{name}.json`,
        };
        if (config?.registries) {
          for (const [key, val] of Object.entries(config.registries)) {
            registries[key] = typeof val === 'string' ? val : val.url;
          }
        }
        return textResult(JSON.stringify({ registries }, null, 2));
      } catch (err) {
        return errorResult(err);
      }
    }
  );

  server.tool(
    'list_items_in_registries',
    'List available components, blocks, and services in configured registries',
    {
      registries: z.array(z.string()).optional(),
      limit: z.number().int().positive().optional(),
      offset: z.number().int().min(0).optional(),
      cwd: z.string().optional(),
    },
    async ({ registries, limit = 20, offset = 0, cwd }) => {
      try {
        const targetCwd = cwd ?? defaultCwd;
        const config = getConfig(targetCwd) ?? undefined;
        const targets = registries?.length
          ? registries
          : ['@buddhilive', ...Object.keys(config?.registries ?? {})];

        const all: Array<RegistryIndexItem & { registry: string }> = [];
        for (const reg of [...new Set(targets)]) {
          const index = await fetchRegistryIndex(reg, config);
          for (const item of index.items) {
            all.push({ ...item, registry: reg });
          }
        }

        const page = all.slice(offset, offset + limit);
        return textResult(
          formatSearchResults(page, {
            total: all.length,
            offset,
            limit,
            hasMore: offset + limit < all.length,
          })
        );
      } catch (err) {
        return errorResult(err);
      }
    }
  );

  server.tool(
    'search_items_in_registries',
    'Search for components, blocks, or services across registries using a fuzzy query',
    {
      query: z.string(),
      registries: z.array(z.string()).optional(),
      limit: z.number().int().positive().optional(),
      offset: z.number().int().min(0).optional(),
      cwd: z.string().optional(),
    },
    async ({ query, registries, limit = 20, offset = 0, cwd }) => {
      try {
        const targetCwd = cwd ?? defaultCwd;
        const config = getConfig(targetCwd) ?? undefined;
        const targets = registries?.length
          ? registries
          : ['@buddhilive', ...Object.keys(config?.registries ?? {})];

        const all: Array<RegistryIndexItem & { registry: string }> = [];
        for (const reg of [...new Set(targets)]) {
          const index = await fetchRegistryIndex(reg, config);
          for (const item of index.items) {
            all.push({ ...item, registry: reg });
          }
        }

        const filtered = query.trim()
          ? fuzzysort
              .go(query.trim(), all, {
                keys: ['name', 'title', 'description'],
                threshold: -1000,
              })
              .map((r) => r.obj)
          : all;

        const page = filtered.slice(offset, offset + limit);
        return textResult(
          formatSearchResults(page, {
            total: filtered.length,
            offset,
            limit,
            hasMore: offset + limit < filtered.length,
          })
        );
      } catch (err) {
        return errorResult(err);
      }
    }
  );

  server.tool(
    'view_items_in_registries',
    'Inspect full source files and dependencies for one or more registry items',
    {
      items: z.array(z.string()).min(1),
      cwd: z.string().optional(),
    },
    async ({ items, cwd }) => {
      try {
        const targetCwd = cwd ?? defaultCwd;
        const config = getConfig(targetCwd) ?? undefined;
        const resolved = await Promise.all(
          items.map((name) => fetchRegistryItem(name, config))
        );
        return textResult(formatRegistryItems(resolved));
      } catch (err) {
        return errorResult(err);
      }
    }
  );

  server.tool(
    'get_item_examples_from_registries',
    'Find block or example items matching a query',
    {
      query: z.string(),
      registries: z.array(z.string()).optional(),
      cwd: z.string().optional(),
    },
    async ({ query, registries, cwd }) => {
      try {
        const targetCwd = cwd ?? defaultCwd;
        const config = getConfig(targetCwd) ?? undefined;
        const targets = registries?.length ? registries : ['@buddhilive'];

        const matches: Array<RegistryIndexItem & { registry: string }> = [];
        for (const reg of targets) {
          const index = await fetchRegistryIndex(reg, config);
          for (const item of index.items) {
            if (
              item.type === 'registry:block' &&
              item.name.toLowerCase().includes(query.toLowerCase())
            ) {
              matches.push({ ...item, registry: reg });
            }
          }
        }

        return textResult(
          formatSearchResults(matches.slice(0, 10), {
            total: matches.length,
            offset: 0,
            limit: 10,
            hasMore: matches.length > 10,
          })
        );
      } catch (err) {
        return errorResult(err);
      }
    }
  );

  server.tool(
    'get_add_command_for_items',
    'Generate the CLI command to add the requested registry items',
    {
      items: z.array(z.string()).min(1),
      cwd: z.string().optional(),
    },
    async ({ items, cwd }) => {
      try {
        return textResult(formatAddCommand(items, cwd ?? defaultCwd));
      } catch (err) {
        return errorResult(err);
      }
    }
  );

  server.tool(
    'get_audit_checklist',
    'Return the post-install verification checklist for angular.lk components',
    {},
    async () => textResult(AUDIT_CHECKLIST)
  );

  return server;
}
