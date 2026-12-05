import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const LK_LIB = path.join(ROOT, 'projects/lk/src/lib');
const BLOCKS_DIR = path.join(ROOT, 'projects/docs/src/app/docs/blocks');

function walkFiles(dir, exts = ['.ts', '.css', '.html']) {
  if (!existsSync(dir)) return [];
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      results.push(...walkFiles(full, exts));
    } else if (
      exts.some((ext) => entry.endsWith(ext)) &&
      !entry.endsWith('.spec.ts') &&
      !entry.startsWith('ng-doc.')
    ) {
      results.push(full);
    }
  }
  return results.sort();
}

function toPosixRel(absPath) {
  return path.relative(ROOT, absPath).replace(/\\/g, '/');
}

function inferNpmDependencies(files) {
  const deps = new Set();
  const known = [
    'class-variance-authority',
    'clsx',
    'tailwind-merge',
    'lucide-angular',
    'echarts',
    '@angular/cdk',
  ];
  for (const file of files) {
    const content = readFileSync(file, 'utf8');
    for (const pkg of known) {
      if (content.includes(`'${pkg}`) || content.includes(`"${pkg}`)) {
        deps.add(pkg);
      }
    }
  }
  return [...deps].sort();
}

function inferRegistryDependencies(files, selfName, availableNames) {
  const deps = new Set();
  for (const file of files) {
    const content = readFileSync(file, 'utf8');
    const importMatches = content.matchAll(/from\s+['"]([^'"]+)['"]/g);
    for (const m of importMatches) {
      const spec = m[1];
      if (spec.includes('/utils/cn')) deps.add('cn');
      if (spec.includes('/services/mobile.service')) deps.add('mobile.service');
      if (spec.includes('/services/theme.service')) deps.add('theme.service');
      if (spec.includes('/services/toast.service')) deps.add('toast.service');
      if (spec.includes('/services/sidebar.service')) deps.add('sidebar.service');
      const compMatch = spec.match(/(?:^|\/)components\/([a-z0-9-]+)/);
      if (compMatch?.[1] && compMatch[1] !== selfName && availableNames.has(compMatch[1])) {
        deps.add(compMatch[1]);
      }
      const sibMatch = spec.match(/^\.\.\/([a-z0-9-]+)(?:\/|$)/);
      if (sibMatch?.[1] && sibMatch[1] !== selfName && availableNames.has(sibMatch[1])) {
        deps.add(sibMatch[1]);
      }
    }
  }
  deps.delete(selfName);
  return [...deps].sort();
}

const items = [];

// 1. Utils (registry:lib)
for (const file of walkFiles(path.join(LK_LIB, 'utils'), ['.ts'])) {
  const name = path.basename(file, '.ts');
  items.push({
    name,
    type: 'registry:lib',
    dependencies: inferNpmDependencies([file]),
    files: [{ path: toPosixRel(file), type: 'registry:lib' }],
  });
}

// 2. Services (registry:service)
for (const file of walkFiles(path.join(LK_LIB, 'services'), ['.ts'])) {
  const name = path.basename(file, '.ts');
  items.push({
    name,
    type: 'registry:service',
    dependencies: inferNpmDependencies([file]),
    files: [{ path: toPosixRel(file), type: 'registry:service' }],
  });
}

// 3. Tokens (registry:theme)
for (const file of walkFiles(path.join(LK_LIB, 'tokens'), ['.ts'])) {
  const name = `tokens-${path.basename(file, '.ts')}`;
  items.push({
    name,
    type: 'registry:theme',
    files: [{ path: toPosixRel(file), type: 'registry:theme' }],
  });
}

// 4. UI Components (registry:ui)
const compDirs = readdirSync(path.join(LK_LIB, 'components')).filter((d) =>
  statSync(path.join(LK_LIB, 'components', d)).isDirectory()
);
const availableNames = new Set([
  ...items.map((i) => i.name),
  ...compDirs,
]);

for (const dirName of compDirs.sort()) {
  const compDir = path.join(LK_LIB, 'components', dirName);
  const files = walkFiles(compDir, ['.ts', '.css', '.html']);
  if (files.length === 0) continue;
  const deps = inferNpmDependencies(files);
  const regDeps = inferRegistryDependencies(files, dirName, availableNames);
  items.push({
    name: dirName,
    type: 'registry:ui',
    ...(deps.length > 0 ? { dependencies: deps } : {}),
    ...(regDeps.length > 0 ? { registryDependencies: regDeps } : {}),
    files: files.map((f) => ({ path: toPosixRel(f), type: 'registry:ui' })),
  });
}

// 5. Blocks (registry:block)
if (existsSync(BLOCKS_DIR)) {
  const blockDirs = readdirSync(BLOCKS_DIR).filter(
    (d) => d !== 'shared' && statSync(path.join(BLOCKS_DIR, d)).isDirectory()
  );
  for (const blockName of blockDirs.sort()) {
    const blockDir = path.join(BLOCKS_DIR, blockName);
    const files = walkFiles(blockDir, ['.ts', '.css', '.html']);
    if (files.length === 0) continue;
    const deps = inferNpmDependencies(files);
    const regDeps = inferRegistryDependencies(files, blockName, availableNames);
    items.push({
      name: blockName,
      type: 'registry:block',
      categories: [blockName.split('-')[0]],
      ...(deps.length > 0 ? { dependencies: deps } : {}),
      ...(regDeps.length > 0 ? { registryDependencies: regDeps } : {}),
      files: files.map((f) => ({ path: toPosixRel(f), type: 'registry:block' })),
    });
  }
}

const manifest = {
  $schema: 'https://angular.lk/schema/registry.json',
  name: 'angular-lk',
  homepage: 'https://angular.lk',
  items,
};

writeFileSync(path.join(ROOT, 'registry.json'), `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
console.log(`Generated registry.json with ${items.length} items.`);
