import path from 'node:path';
import { describe, expect, it } from 'vitest';
import type { ComponentsConfig } from '../schema/index.js';
import { transformImports } from './import-transformer.js';

function makeConfig(useAliases: boolean): ComponentsConfig {
  const cwd = path.resolve('/tmp/ng-app');
  return {
    style: 'vega',
    tailwind: { css: 'src/styles.css', baseColor: 'neutral', cssVariables: true },
    iconLibrary: '@lucide/angular',
    aliases: useAliases
      ? {
          components: '@/components',
          ui: '@/components/ui',
          utils: '@/lib/utils',
          services: '@/services',
        }
      : {
          components: 'src/app/components',
          ui: 'src/app/components/ui',
          utils: 'src/app/lib/utils',
          services: 'src/app/services',
        },
    resolvedPaths: {
      cwd,
      tailwindConfig: '',
      tailwindCss: path.join(cwd, 'src/styles.css'),
      components: path.join(cwd, 'src/app/components'),
      ui: path.join(cwd, 'src/app/components/ui'),
      utils: path.join(cwd, 'src/app/lib/utils'),
      blocks: path.join(cwd, 'src/app/blocks'),
      services: path.join(cwd, 'src/app/services'),
      tokens: path.join(cwd, 'src/app/tokens'),
    },
  };
}

describe('transformImports', () => {
  const sample = `
import { Component } from '@angular/core';
import { cn } from '../../utils/cn';
import { MobileService } from '../../services/mobile.service';
import { LkButton } from '../components/button/button';
`;

  it('rewrites internal imports to @/* path aliases when configured', () => {
    const out = transformImports(sample, 'src/app/components/ui/dialog/dialog.ts', makeConfig(true));
    expect(out).toContain(`'@/lib/utils/cn'`);
    expect(out).toContain(`'@/services/mobile.service'`);
    expect(out).toContain(`'@/components/ui/button/button'`);
    expect(out).toContain(`'@angular/core'`);
  });

  it('falls back to accurate relative paths when @/* aliases are not used', () => {
    const out = transformImports(sample, 'src/app/components/ui/dialog/dialog.ts', makeConfig(false));
    expect(out).toContain(`'../../../lib/utils/cn'`);
    expect(out).toContain(`'../../../services/mobile.service'`);
    expect(out).toContain(`'../button/button'`);
  });
});
