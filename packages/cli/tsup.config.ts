import { defineConfig } from 'tsup';

export default defineConfig((options) => ({
  clean: !options.watch,
  dts: true,
  entry: [
    'src/index.ts',
    'src/registry/index.ts',
    'src/schema/index.ts',
    'src/mcp/index.ts',
  ],
  format: ['esm'],
  sourcemap: false,
  minify: false,
  target: 'node20',
  outDir: 'dist',
  treeshake: true,
}));
