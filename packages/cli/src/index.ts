#!/usr/bin/env node
import { Command } from 'commander';
import pkg from '../package.json' with { type: 'json' };
import { runAdd } from './commands/add.js';
import { runBuild } from './commands/build.js';
import { runDiff } from './commands/diff.js';
import { runInit } from './commands/init.js';
import { runMcp } from './commands/mcp.js';
import { runSearch } from './commands/search.js';
import { runUpdate } from './commands/update.js';
import { runView } from './commands/view.js';
import { RegistryError } from './registry/errors.js';
import { logger } from './utils/logger.js';

export function createProgram(): Command {
  const program = new Command()
    .name('lk')
    .description('Add angular.lk components, blocks, and themes to your Angular project')
    .version(pkg.version, '-v, --version', 'Display the CLI version');

  program
    .command('init')
    .description('Initialize angular.lk and configure components.json in your Angular workspace')
    .option('-y, --yes', 'Skip confirmation prompts', false)
    .option('-d, --defaults', 'Use default configuration', false)
    .option('-f, --force', 'Force overwrite of existing components.json', false)
    .option('--skip-install', 'Skip installing npm dependencies', false)
    .option('-p, --project <name>', 'Target Angular project in angular.json')
    .option('-s, --style <style>', 'Style preset (vega, nova, maia, lyra, luma, mira, rhea, sera)')
    .option('-b, --base-color <color>', 'Base color (neutral, stone, zinc, gray, slate)')
    .option('-c, --cwd <cwd>', 'Working directory', process.cwd())
    .action(async (opts) => {
      await runInit(opts);
    });

  program
    .command('add')
    .description('Add components, blocks, or services from the registry')
    .argument('[components...]', 'Component names, @namespace/item, or URLs')
    .option('-y, --yes', 'Skip confirmation prompts', false)
    .option('-o, --overwrite', 'Overwrite existing files', false)
    .option('--skip-install', 'Skip installing npm dependencies', false)
    .option('-c, --cwd <cwd>', 'Working directory', process.cwd())
    .action(async (components: string[], opts) => {
      await runAdd(components, opts);
    });

  program
    .command('build')
    .description('Compile registry.json into static JSON artifacts')
    .option('-r, --registry <path>', 'Path to registry.json', 'registry.json')
    .option('-o, --output <dir>', 'Output directory', 'public/r')
    .option('-c, --cwd <cwd>', 'Working directory', process.cwd())
    .action(async (opts) => {
      await runBuild(opts);
    });

  program
    .command('search')
    .description('Search items across configured registries')
    .argument('[query]', 'Search query')
    .option('-r, --registry <registry>', 'Registry URL or namespace')
    .option('-l, --limit <number>', 'Maximum items to display', (v) => Number.parseInt(v, 10), 20)
    .option('-o, --offset <number>', 'Pagination offset', (v) => Number.parseInt(v, 10), 0)
    .option('-c, --cwd <cwd>', 'Working directory', process.cwd())
    .action(async (query: string | undefined, opts) => {
      await runSearch({ ...opts, query });
    });

  program
    .command('view')
    .description('Inspect registry item metadata, dependencies, and files')
    .argument('<items...>', 'Item names or @namespace/item handles')
    .option('-c, --cwd <cwd>', 'Working directory', process.cwd())
    .action(async (items: string[], opts) => {
      await runView(items, opts);
    });

  program
    .command('diff')
    .description('Compare a locally installed component against the upstream registry')
    .argument('<component>', 'Component name')
    .option('-c, --cwd <cwd>', 'Working directory', process.cwd())
    .action(async (component: string, opts) => {
      await runDiff(component, opts);
    });

  program
    .command('update')
    .description('Analyze components.json and interactively replace outdated installed components')
    .argument('[components...]', 'Optional component names to update')
    .option('-y, --yes', 'Replace all outdated components without prompting', false)
    .option('--skip-install', 'Skip installing npm dependencies', false)
    .option('-c, --cwd <cwd>', 'Working directory', process.cwd())
    .action(async (components: string[], opts) => {
      await runUpdate(components, opts);
    });

  program
    .command('mcp')
    .description('Start the Model Context Protocol (MCP) server over stdio')
    .option('-c, --cwd <cwd>', 'Working directory', process.cwd())
    .action(async (opts) => {
      await runMcp(opts.cwd);
    });

  return program;
}

async function main(): Promise<void> {
  const program = createProgram();
  await program.parseAsync(process.argv);
}

main().catch((err) => {
  if (err instanceof RegistryError) {
    logger.error(err.message);
    if (err.suggestion) {
      logger.info(err.suggestion);
    }
  } else {
    logger.error(err instanceof Error ? err.message : String(err));
  }
  process.exit(1);
});
