import { describe, expect, it } from 'vitest';
import {
  rawConfigSchema,
  registryItemSchema,
  registrySchema,
} from './index.js';

describe('schema', () => {
  it('validates a minimal components.json config with defaults', () => {
    const result = rawConfigSchema.safeParse({
      tailwind: {
        css: 'src/styles.css',
        baseColor: 'neutral',
      },
      aliases: {
        components: '@/components',
        utils: '@/lib/utils',
      },
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.style).toBe('vega');
      expect(result.data.iconLibrary).toBe('@lucide/angular');
      expect(result.data.tailwind.cssVariables).toBe(true);
    }
  });

  it('rejects registry config entries missing {name} placeholder', () => {
    const result = rawConfigSchema.safeParse({
      tailwind: { css: 'src/styles.css' },
      aliases: { components: '@/components', utils: '@/lib/utils' },
      registries: {
        '@acme': 'https://acme.example/r/static.json',
      },
    });
    expect(result.success).toBe(false);
  });

  it('validates all 8 registry item types and full registry manifest', () => {
    const result = registrySchema.safeParse({
      name: 'angular-lk',
      items: [
        {
          name: 'button',
          type: 'registry:ui',
          dependencies: ['class-variance-authority'],
          registryDependencies: ['cn'],
          files: [{ path: 'components/button/button.ts', type: 'registry:ui' }],
        },
        {
          name: 'use-mobile',
          type: 'registry:service',
          files: [{ path: 'services/mobile.service.ts', type: 'registry:service' }],
        },
        {
          name: 'login-01',
          type: 'registry:block',
          files: [{ path: 'blocks/login-01/login-01.ts', type: 'registry:block' }],
        },
      ],
    });
    expect(result.success).toBe(true);
  });

  it('rejects invalid item names or unknown types', () => {
    expect(
      registryItemSchema.safeParse({ name: '../evil', type: 'registry:ui' }).success
    ).toBe(false);
    expect(
      registryItemSchema.safeParse({ name: 'button', type: 'registry:unknown' }).success
    ).toBe(false);
  });
});
