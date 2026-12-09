#!/usr/bin/env node
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const libDir = path.join(rootDir, 'projects', 'lk', 'src', 'lib');

const AI_ELEMENT_NAMES = new Set([
  'agent',
  'ai-image',
  'artifact',
  'attachment',
  'audio-player',
  'bubble',
  'canvas',
  'chain-of-thought',
  'checkpoint',
  'code-block',
  'commit',
  'confirmation',
  'context',
  'conversation',
  'environment-variables',
  'file-tree',
  'inline-citation',
  'jsx-preview',
  'marker',
  'message',
  'message-scroller',
  'mic-selector',
  'model-selector',
  'open-in-chat',
  'package-info',
  'persona',
  'plan',
  'prompt-input',
  'queue',
  'reasoning',
  'sandbox',
  'schema-display',
  'shimmer',
  'snippet',
  'sources',
  'speech-input',
  'stack-trace',
  'subagent',
  'suggestion',
  'task',
  'terminal',
  'test-results',
  'tool',
  'trace',
  'transcription',
  'voice-selector',
  'web-preview',
]);

const EXTERNAL_NPM_PACKAGES = new Set([
  '@angular/cdk',
  'class-variance-authority',
  'clsx',
  'echarts',
  '@lucide/angular',
  'marked',
  'shiki',
  'tailwind-merge',
]);

const DESCRIPTION_OVERRIDES = {
  agent: 'Structured AI agent definition card showing model assignment, instructions, tools, and output schema.',
  'ai-image': 'AI-generated image frame supporting base64 payloads, captions, and hover actions.',
  artifact: 'Structured container for generated code, documents, or visualizations with action controls.',
  attachment: 'Compact attachment preview chip and list for files, images, and code context.',
  'audio-player': 'Composable audio player with play/pause, seek, progress slider, timecodes, and mute controls.',
  bubble: 'Conversational chat bubble surface supporting tonal variants and compact alignment.',
  canvas: 'Native Angular node-based agent workflow canvas with pan/zoom, draggable nodes, and SVG Bezier edges.',
  'chain-of-thought': 'Visualizes multi-step reasoning traces with connector lines and grounded search badges.',
  checkpoint: 'Conversation divider marking restorable workspace and thread snapshots.',
  'code-block': 'Shiki syntax-highlighted code block with line numbers, language selector, and copy button.',
  commit: 'Collapsible git commit summary displaying SHA hash, author metadata, and +/- file diffs.',
  confirmation: 'Human-in-the-loop tool execution approval banner with accept/reject states.',
  context: 'Context window ring gauge and hover breakdown of input, output, reasoning, and cached tokens.',
  conversation: 'Auto-scrolling conversation viewport with empty state, scroll-to-bottom button, and Markdown export.',
  'environment-variables': 'Masked environment variable inspector with global visibility toggle and copy actions.',
  'file-tree': 'Accessible tree explorer with expand/collapse folders and git change status indicators.',
  'inline-citation': 'Hover-card inline citation badge with multi-source quote carousel.',
  'jsx-preview': 'Streaming-resilient HTML/JSX markup preview with tag healing, sanitization, and error boundary.',
  marker: 'Semantic timestamp or status divider marker inside conversation streams.',
  message: 'Aligned conversation turn layout with avatar, bubble, Markdown response, toolbar, and response branches.',
  'message-scroller': 'Sticky-bottom virtual-friendly scroll viewport tailored for streaming AI messages.',
  'mic-selector': 'Searchable microphone input selector backed by navigator.mediaDevices or custom lists.',
  'model-selector': 'Searchable command dialog for selecting LLM providers and models.',
  'open-in-chat': 'Dropdown launcher opening prompts in ChatGPT, Claude, Gemini, v0, or Cursor.',
  'package-info': 'Dependency change inspector displaying semver version diffs and dependency trees.',
  persona: 'Animated conversational voice presence orb across idle, listening, thinking, speaking, and asleep states.',
  plan: 'Collapsible execution plan card with streaming shimmer title and action slots.',
  'prompt-input': 'Multi-modal prompt composer with auto-growing textarea, file drag/drop/paste, and speech input.',
  queue: 'Collapsible task queue organizing pending and completed agent steps.',
  reasoning: 'Collapsible model thinking disclosure with live shimmer, duration timer, and Markdown body.',
  sandbox: 'Collapsible code-and-output sandbox container with tabbed switching.',
  'schema-display': 'Interactive API endpoint and JSON schema inspector for methods, parameters, and payloads.',
  shimmer: 'Animated gradient shimmer text indicator for active thinking and streaming states.',
  snippet: 'Single-line CLI command or token snippet box with copy action.',
  sources: 'Collapsible reference source list with safe external link validation.',
  'speech-input': 'Voice dictation trigger using Web Speech API with MediaRecorder fallback.',
  'stack-trace': 'Collapsible runtime error stack trace viewer with clickable frames and internal frame filtering.',
  subagent: 'Collapsible delegated subagent execution summary card.',
  suggestion: 'Horizontally scrollable starter prompt chips.',
  task: 'Collapsible agent task progress item with inline file badges.',
  terminal: 'ANSI-colored streaming terminal output viewer with copy and clear actions.',
  'test-results': 'Structured test runner report with pass/fail/skip summary, suite breakdown, and error traces.',
  tool: 'Collapsible tool invocation card displaying lifecycle state, JSON input, and output/error slots.',
  trace: 'Base collapsible execution trace timeline with hierarchical step indicators.',
  transcription: 'Time-synced clickable transcript viewer synchronized with audio playback.',
  'voice-selector': 'Searchable voice synthesis profile dialog with attributes and sample preview controls.',
  'web-preview': 'Sandboxed iframe previewer with URL bar, reload controls, and console log drawer.',
};

function toTitle(slug) {
  return slug
    .split('-')
    .map((part) => (part === 'ai' ? 'AI' : part === 'jsx' ? 'JSX' : part.charAt(0).toUpperCase() + part.slice(1)))
    .join(' ');
}

function collectFiles(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const abs = path.join(dir, entry);
    const stat = statSync(abs);
    if (stat.isDirectory()) {
      results.push(...collectFiles(abs));
    } else if (
      stat.isFile() &&
      !entry.endsWith('.spec.ts') &&
      !entry.endsWith('.test.ts') &&
      (entry.endsWith('.ts') || entry.endsWith('.css'))
    ) {
      results.push(abs);
    }
  }
  return results.sort();
}

function parseImports(filePath) {
  const source = readFileSync(filePath, 'utf8');
  const specifiers = [];
  const regex = /(?:import|export)\s+(?:type\s+)?(?:[^'"`]*?\s+from\s+)?['"]([^'"]+)['"]/g;
  let match;
  while ((match = regex.exec(source)) !== null) {
    specifiers.push(match[1]);
  }
  return specifiers;
}

function normalizePkgName(specifier) {
  if (specifier.startsWith('@')) {
    const parts = specifier.split('/');
    return parts.length >= 2 ? `${parts[0]}/${parts[1]}` : specifier;
  }
  return specifier.split('/')[0];
}

function extractFirstJsdocSummary(filePath) {
  const source = readFileSync(filePath, 'utf8');
  const match = source.match(/\/\*\*\s*\n([\s\S]*?)\*\//);
  if (!match) return undefined;
  const cleaned = match[1]
    .split('\n')
    .map((line) => line.replace(/^\s*\*\s?/, '').trim())
    .filter(Boolean)
    .join(' ');
  return cleaned || undefined;
}

function extractExportedSymbols(filePath) {
  const source = readFileSync(filePath, 'utf8');
  const symbols = new Set();
  const declRegex = /export\s+(?:declare\s+)?(?:abstract\s+)?(?:class|function|const|let|var|type|interface|enum)\s+([A-Za-z0-9_]+)/g;
  let match;
  while ((match = declRegex.exec(source)) !== null) {
    symbols.add(match[1]);
  }
  const braceRegex = /export\s+(?:type\s+)?\{([^}]+)\}/g;
  while ((match = braceRegex.exec(source)) !== null) {
    for (const part of match[1].split(',')) {
      const cleaned = part.replace(/^\s*type\s+/, '').trim();
      if (!cleaned) continue;
      const asMatch = cleaned.match(/\s+as\s+([A-Za-z0-9_]+)$/);
      symbols.add(asMatch ? asMatch[1] : cleaned);
    }
  }
  return symbols;
}

function extractNamedImports(filePath, targetSpecifiers) {
  const source = readFileSync(filePath, 'utf8');
  const imported = [];
  const regex = /import\s+(?:type\s+)?\{([\s\S]*?)\}\s+from\s+['"]([^'"]+)['"]/g;
  let match;
  while ((match = regex.exec(source)) !== null) {
    if (!targetSpecifiers.has(match[2])) continue;
    for (const part of match[1].split(',')) {
      const cleaned = part.replace(/^\s*type\s+/, '').trim();
      if (!cleaned) continue;
      const orig = cleaned.split(/\s+as\s+/)[0].trim();
      if (orig) imported.push(orig);
    }
  }
  return imported;
}

function buildRegistry() {
  const items = [];
  const validItemNames = new Set();

  // 1. Utilities (registry:lib)
  const utilsDir = path.join(libDir, 'utils');
  const utilFiles = existsSync(utilsDir)
    ? readdirSync(utilsDir).filter((f) => f.endsWith('.ts') && !f.endsWith('.spec.ts')).sort()
    : [];

  for (const file of utilFiles) {
    const slug = file.replace(/\.ts$/, '');
    const name = slug === 'cn' ? 'cn' : `util-${slug}`;
    validItemNames.add(name);
    const abs = path.join(utilsDir, file);
    const specifiers = parseImports(abs);
    const dependencies = new Set();
    const registryDependencies = new Set();

    for (const spec of specifiers) {
      if (!spec.startsWith('.')) {
        const pkg = normalizePkgName(spec);
        if (EXTERNAL_NPM_PACKAGES.has(pkg)) dependencies.add(pkg);
      } else {
        const resolved = path.resolve(path.dirname(abs), spec);
        const relFromLib = path.relative(libDir, resolved).replace(/\\/g, '/');
        if (relFromLib.startsWith('services/')) {
          const svcSlug = relFromLib.slice('services/'.length).replace(/\.ts$/, '').replace(/\.service$/, '');
          registryDependencies.add(`service-${svcSlug}`);
        } else if (relFromLib.startsWith('utils/')) {
          const utilSlug = relFromLib.slice('utils/'.length).replace(/\.ts$/, '');
          const depName = utilSlug === 'cn' ? 'cn' : `util-${utilSlug}`;
          if (depName !== name) registryDependencies.add(depName);
        } else if (relFromLib.startsWith('components/')) {
          registryDependencies.add(relFromLib.split('/')[1]);
        }
      }
    }

    items.push({
      name,
      type: 'registry:lib',
      title: toTitle(slug),
      description: extractFirstJsdocSummary(abs) ?? `${toTitle(slug)} utility helper for angular.lk.`,
      categories: ['lib'],
      dependencies: dependencies.size > 0 ? [...dependencies].sort() : undefined,
      registryDependencies: registryDependencies.size > 0 ? [...registryDependencies].sort() : undefined,
      files: [
        {
          path: path.relative(rootDir, abs).replace(/\\/g, '/'),
          type: 'registry:lib',
        },
      ],
    });
  }

  // 2. Services (registry:service)
  const servicesDir = path.join(libDir, 'services');
  const serviceFiles = existsSync(servicesDir)
    ? readdirSync(servicesDir).filter((f) => f.endsWith('.ts') && !f.endsWith('.spec.ts')).sort()
    : [];

  for (const file of serviceFiles) {
    const slug = file.replace(/\.ts$/, '').replace(/\.service$/, '');
    const name = `service-${slug}`;
    validItemNames.add(name);
    const abs = path.join(servicesDir, file);
    const specifiers = parseImports(abs);
    const dependencies = new Set();
    const registryDependencies = new Set();

    for (const spec of specifiers) {
      if (!spec.startsWith('.')) {
        const pkg = normalizePkgName(spec);
        if (EXTERNAL_NPM_PACKAGES.has(pkg)) dependencies.add(pkg);
      } else {
        const resolved = path.resolve(path.dirname(abs), spec);
        const relFromLib = path.relative(libDir, resolved).replace(/\\/g, '/');
        if (relFromLib.startsWith('tokens/')) {
          registryDependencies.add('tokens');
        } else if (relFromLib.startsWith('utils/')) {
          const utilSlug = relFromLib.slice('utils/'.length).replace(/\.ts$/, '');
          registryDependencies.add(utilSlug === 'cn' ? 'cn' : `util-${utilSlug}`);
        } else if (relFromLib.startsWith('services/')) {
          const svcSlug = relFromLib.slice('services/'.length).replace(/\.ts$/, '').replace(/\.service$/, '');
          const depName = `service-${svcSlug}`;
          if (depName !== name) registryDependencies.add(depName);
        }
      }
    }

    items.push({
      name,
      type: 'registry:service',
      title: `${toTitle(slug)} Service`,
      description: extractFirstJsdocSummary(abs) ?? `${toTitle(slug)} reactive Angular service.`,
      categories: ['services'],
      dependencies: dependencies.size > 0 ? [...dependencies].sort() : undefined,
      registryDependencies: registryDependencies.size > 0 ? [...registryDependencies].sort() : undefined,
      files: [
        {
          path: path.relative(rootDir, abs).replace(/\\/g, '/'),
          type: 'registry:service',
        },
      ],
    });
  }

  // 3. Tokens (registry:theme)
  const tokensDir = path.join(libDir, 'tokens');
  const tokenFiles = existsSync(tokensDir)
    ? readdirSync(tokensDir).filter((f) => f.endsWith('.ts') && !f.endsWith('.spec.ts')).sort()
    : [];

  if (tokenFiles.length > 0) {
    validItemNames.add('tokens');
    items.push({
      name: 'tokens',
      type: 'registry:theme',
      title: 'Design Tokens',
      description: 'Theme, style preset, and typography token definitions for angular.lk.',
      categories: ['theme'],
      files: tokenFiles.map((file) => ({
        path: `projects/lk/src/lib/tokens/${file}`,
        type: 'registry:theme',
      })),
    });
  }

  // 4. Components (registry:ui)
  const componentsDir = path.join(libDir, 'components');
  const componentDirs = readdirSync(componentsDir)
    .filter((entry) => statSync(path.join(componentsDir, entry)).isDirectory())
    .sort();

  for (const name of componentDirs) {
    validItemNames.add(name);
  }

  for (const name of componentDirs) {
    const dir = path.join(componentsDir, name);
    const files = collectFiles(dir);
    if (files.length === 0) continue;

    const dependencies = new Set();
    const registryDependencies = new Set();

    for (const abs of files) {
      const specifiers = parseImports(abs);
      for (const spec of specifiers) {
        if (!spec.startsWith('.')) {
          const pkg = normalizePkgName(spec);
          if (EXTERNAL_NPM_PACKAGES.has(pkg)) dependencies.add(pkg);
          continue;
        }

        const resolved = path.resolve(path.dirname(abs), spec);
        const relFromLib = path.relative(libDir, resolved).replace(/\\/g, '/');

        if (relFromLib.startsWith('components/')) {
          const targetComp = relFromLib.split('/')[1];
          if (targetComp && targetComp !== name && validItemNames.has(targetComp)) {
            registryDependencies.add(targetComp);
          }
        } else if (relFromLib.startsWith('utils/')) {
          const utilSlug = relFromLib.slice('utils/'.length).replace(/\.ts$/, '');
          const depName = utilSlug === 'cn' ? 'cn' : `util-${utilSlug}`;
          if (validItemNames.has(depName)) registryDependencies.add(depName);
        } else if (relFromLib.startsWith('services/')) {
          const svcSlug = relFromLib.slice('services/'.length).replace(/\.ts$/, '').replace(/\.service$/, '');
          const depName = `service-${svcSlug}`;
          if (validItemNames.has(depName)) registryDependencies.add(depName);
        } else if (relFromLib.startsWith('tokens/')) {
          if (validItemNames.has('tokens')) registryDependencies.add('tokens');
        }
      }
    }

    const mainFile = path.join(dir, `${name}.ts`);
    const description =
      DESCRIPTION_OVERRIDES[name] ??
      (existsSync(mainFile) ? extractFirstJsdocSummary(mainFile) : undefined) ??
      `${toTitle(name)} component for angular.lk.`;

    items.push({
      name,
      type: 'registry:ui',
      title: toTitle(name),
      description,
      categories: AI_ELEMENT_NAMES.has(name) ? ['ai-elements'] : ['ui'],
      dependencies: dependencies.size > 0 ? [...dependencies].sort() : undefined,
      registryDependencies: registryDependencies.size > 0 ? [...registryDependencies].sort() : undefined,
      files: files.map((abs) => ({
        path: path.relative(rootDir, abs).replace(/\\/g, '/'),
        type: 'registry:ui',
      })),
    });
  }

  // Build symbol -> registry item lookup from all library items
  const symbolToItem = new Map();
  for (const item of items) {
    for (const f of item.files) {
      const abs = path.join(rootDir, f.path);
      if (!abs.endsWith('.ts')) continue;
      for (const sym of extractExportedSymbols(abs)) {
        if (!symbolToItem.has(sym)) {
          symbolToItem.set(sym, item.name);
        }
      }
    }
  }

  // 5. Blocks (registry:block)
  const blocksDir = path.join(rootDir, 'projects', 'docs', 'src', 'app', 'docs', 'blocks');
  const sharedSidebarData = path.join(blocksDir, 'shared', 'sidebar-data.ts');
  if (existsSync(sharedSidebarData)) {
    validItemNames.add('shared-sidebar-data');
    items.push({
      name: 'shared-sidebar-data',
      type: 'registry:block',
      title: 'Shared Sidebar Data',
      description: 'Shared navigation data model and sample items used by dashboard and sidebar blocks.',
      categories: ['blocks'],
      files: [
        {
          path: path.relative(rootDir, sharedSidebarData).replace(/\\/g, '/'),
          type: 'registry:block',
        },
      ],
    });
  }

  if (existsSync(blocksDir)) {
    const blockDirs = readdirSync(blocksDir)
      .filter((entry) => entry !== 'shared' && statSync(path.join(blocksDir, entry)).isDirectory())
      .sort();

    for (const name of blockDirs) {
      validItemNames.add(name);
    }

    for (const name of blockDirs) {
      const dir = path.join(blocksDir, name);
      const files = collectFiles(dir).filter((abs) => {
        const base = path.basename(abs);
        return base !== 'ng-doc.page.ts' && !base.endsWith('-preview.component.ts');
      });
      if (files.length === 0) continue;

      const dependencies = new Set();
      const registryDependencies = new Set();

      for (const abs of files) {
        const specifiers = parseImports(abs);
        for (const spec of specifiers) {
          if (!spec.startsWith('.')) {
            const pkg = normalizePkgName(spec);
            if (EXTERNAL_NPM_PACKAGES.has(pkg)) dependencies.add(pkg);
          } else {
            const resolved = path.resolve(path.dirname(abs), spec);
            if (resolved.replace(/\\/g, '/').endsWith('/shared/sidebar-data')) {
              registryDependencies.add('shared-sidebar-data');
            }
          }
        }
        for (const sym of extractNamedImports(abs, new Set(['lk', '@buddhilive/lk']))) {
          const itemName = symbolToItem.get(sym);
          if (itemName && itemName !== name) {
            registryDependencies.add(itemName);
          }
        }
      }

      const group = name.split('-')[0];
      items.push({
        name,
        type: 'registry:block',
        title: toTitle(name),
        description: `${toTitle(name)} application block for angular.lk.`,
        categories: ['blocks', group],
        dependencies: dependencies.size > 0 ? [...dependencies].sort() : undefined,
        registryDependencies: registryDependencies.size > 0 ? [...registryDependencies].sort() : undefined,
        files: files.map((abs) => ({
          path: path.relative(rootDir, abs).replace(/\\/g, '/'),
          type: 'registry:block',
        })),
      });
    }
  }

  const chatUiExampleDir = path.join(rootDir, 'projects', 'docs', 'src', 'app', 'examples', 'chat-ui');
  if (existsSync(chatUiExampleDir)) {
    const files = collectFiles(chatUiExampleDir);
    if (files.length > 0) {
      const dependencies = new Set();
      const registryDependencies = new Set();
      for (const abs of files) {
        for (const spec of parseImports(abs)) {
          if (!spec.startsWith('.')) {
            const pkg = normalizePkgName(spec);
            if (EXTERNAL_NPM_PACKAGES.has(pkg)) dependencies.add(pkg);
          }
        }
        for (const sym of extractNamedImports(abs, new Set(['lk', '@buddhilive/lk']))) {
          const itemName = symbolToItem.get(sym);
          if (itemName) registryDependencies.add(itemName);
        }
      }
      items.push({
        name: 'example-chat-ui',
        type: 'registry:block',
        title: 'Chat UI Example',
        description: 'Full-featured AI Chat UI application block built with angular.lk AI elements.',
        categories: ['blocks', 'ai-elements'],
        dependencies: dependencies.size > 0 ? [...dependencies].sort() : undefined,
        registryDependencies: registryDependencies.size > 0 ? [...registryDependencies].sort() : undefined,
        files: files.map((abs) => ({
          path: path.relative(rootDir, abs).replace(/\\/g, '/'),
          type: 'registry:block',
        })),
      });
    }
  }

  const manifest = {
    $schema: 'https://angular.lk/schema/registry.json',
    name: 'angular-lk',
    homepage: 'https://angular.lk',
    items,
  };

  mkdirSync(rootDir, { recursive: true });
  writeFileSync(path.join(rootDir, 'registry.json'), `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
  console.log(`Generated registry.json with ${items.length} items.`);
}

buildRegistry();
