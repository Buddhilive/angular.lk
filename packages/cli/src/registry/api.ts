import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import {
  registryIndexSchema,
  registryItemSchema,
  type ComponentsConfig,
  type RegistryConfigItem,
  type RegistryIndex,
  type RegistryItem,
} from '../schema/index.js';
import { RegistryError } from './errors.js';

export function getDefaultRegistryUrl(): string {
  return process.env['REGISTRY_URL'] ?? 'https://angular.lk/r';
}

export function isUrl(value: string): boolean {
  return value.startsWith('http://') || value.startsWith('https://');
}

export function isNamespacedItem(value: string): boolean {
  return /^@[a-z0-9-_]+\/[a-z0-9-_]+$/i.test(value);
}

export function parseNamespace(value: string): { namespace: string; name: string } | null {
  const match = value.match(/^(@[a-z0-9-_]+)\/([a-z0-9-_]+)$/i);
  if (!match) return null;
  return { namespace: match[1]!, name: match[2]! };
}

function buildRegistryUrl(
  entry: RegistryConfigItem,
  name: string
): { url: string; headers?: Record<string, string> } {
  const template = typeof entry === 'string' ? entry : entry.url;
  let url = template.replaceAll('{name}', encodeURIComponent(name));

  if (typeof entry !== 'string' && entry.params && Object.keys(entry.params).length > 0) {
    const parsed = new URL(url);
    for (const [k, v] of Object.entries(entry.params)) {
      parsed.searchParams.set(k, v);
    }
    url = parsed.toString();
  }

  return {
    url,
    headers: typeof entry === 'string' ? undefined : entry.headers,
  };
}

async function fetchJson(
  urlOrPath: string,
  headers?: Record<string, string>
): Promise<unknown> {
  if (!isUrl(urlOrPath)) {
    const resolved = urlOrPath.startsWith('file://')
      ? new URL(urlOrPath)
      : path.resolve(urlOrPath);
    if (!existsSync(resolved)) {
      throw new RegistryError(`Registry file not found: ${urlOrPath}`, {
        code: 'ITEM_NOT_FOUND',
        suggestion: 'Check the item name or local registry path.',
      });
    }
    try {
      return JSON.parse(readFileSync(resolved, 'utf8'));
    } catch (cause) {
      throw new RegistryError(`Invalid JSON in registry file: ${urlOrPath}`, {
        code: 'INVALID_SCHEMA',
        cause,
      });
    }
  }

  let response: Response;
  try {
    response = await fetch(urlOrPath, {
      headers: {
        Accept: 'application/json',
        ...headers,
      },
      signal: AbortSignal.timeout(15000),
    });
  } catch (cause) {
    throw new RegistryError(`Failed to fetch registry resource at ${urlOrPath}.`, {
      code: 'NETWORK_ERROR',
      suggestion: 'Check your internet connection or REGISTRY_URL configuration.',
      cause,
    });
  }

  if (response.status === 404) {
    throw new RegistryError(`Registry item not found at ${urlOrPath} (HTTP 404).`, {
      code: 'ITEM_NOT_FOUND',
      suggestion: 'Run `lk search` to list available registry items.',
    });
  }

  if (!response.ok) {
    throw new RegistryError(
      `Registry request failed for ${urlOrPath} (HTTP ${response.status} ${response.statusText}).`,
      {
        code: 'NETWORK_ERROR',
      }
    );
  }

  try {
    return await response.json();
  } catch (cause) {
    throw new RegistryError(`Invalid JSON response from ${urlOrPath}.`, {
      code: 'INVALID_SCHEMA',
      cause,
    });
  }
}

export async function fetchRegistryItem(
  itemOrUrl: string,
  config?: ComponentsConfig
): Promise<RegistryItem> {
  let targetUrl = itemOrUrl;
  let headers: Record<string, string> | undefined;

  if (isUrl(itemOrUrl)) {
    targetUrl = itemOrUrl;
  } else if (itemOrUrl.endsWith('.json') && existsSync(path.resolve(itemOrUrl))) {
    targetUrl = path.resolve(itemOrUrl);
  } else if (isNamespacedItem(itemOrUrl)) {
    const parsed = parseNamespace(itemOrUrl)!;
    const registryEntry = config?.registries?.[parsed.namespace];
    if (!registryEntry) {
      if (parsed.namespace === '@buddhilive' || parsed.namespace === '@angular-lk') {
        const base = getDefaultRegistryUrl().replace(/\/$/, '');
        targetUrl = isUrl(base)
          ? `${base}/${parsed.name}.json`
          : path.join(base, `${parsed.name}.json`);
      } else {
        throw new RegistryError(
          `Registry namespace "${parsed.namespace}" is not configured in components.json.`,
          {
            code: 'REGISTRY_NOT_FOUND',
            suggestion: `Add "${parsed.namespace}": "https://example.com/r/{name}.json" to "registries" in components.json.`,
          }
        );
      }
    } else {
      const built = buildRegistryUrl(registryEntry, parsed.name);
      targetUrl = built.url;
      headers = built.headers;
    }
  } else {
    const base = getDefaultRegistryUrl().replace(/\/$/, '');
    targetUrl = isUrl(base)
      ? `${base}/${itemOrUrl}.json`
      : path.join(base, `${itemOrUrl}.json`);
  }

  const raw = await fetchJson(targetUrl, headers);
  const parsed = registryItemSchema.safeParse(raw);
  if (!parsed.success) {
    throw new RegistryError(
      `Invalid registry item payload from ${targetUrl}: ${parsed.error.message}`,
      {
        code: 'INVALID_SCHEMA',
        cause: parsed.error,
      }
    );
  }

  return parsed.data;
}

export async function fetchRegistryIndex(
  registryBaseOrNamespace?: string,
  config?: ComponentsConfig
): Promise<RegistryIndex> {
  let indexUrl: string;
  let headers: Record<string, string> | undefined;

  if (!registryBaseOrNamespace || registryBaseOrNamespace === '@buddhilive' || registryBaseOrNamespace === '@angular-lk') {
    const base = getDefaultRegistryUrl().replace(/\/$/, '');
    indexUrl = isUrl(base) ? `${base}/index.json` : path.join(base, 'index.json');
  } else if (registryBaseOrNamespace.startsWith('@') && config?.registries?.[registryBaseOrNamespace]) {
    const built = buildRegistryUrl(config.registries[registryBaseOrNamespace]!, 'index');
    indexUrl = built.url;
    headers = built.headers;
  } else if (isUrl(registryBaseOrNamespace)) {
    indexUrl = registryBaseOrNamespace.endsWith('.json')
      ? registryBaseOrNamespace
      : `${registryBaseOrNamespace.replace(/\/$/, '')}/index.json`;
  } else {
    const base = path.resolve(registryBaseOrNamespace);
    indexUrl = base.endsWith('.json') ? base : path.join(base, 'index.json');
  }

  const raw = await fetchJson(indexUrl, headers);
  const parsed = registryIndexSchema.safeParse(raw);
  if (!parsed.success) {
    throw new RegistryError(
      `Invalid registry index at ${indexUrl}: ${parsed.error.message}`,
      {
        code: 'INVALID_SCHEMA',
        cause: parsed.error,
      }
    );
  }

  return parsed.data;
}
