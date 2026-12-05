import ora from 'ora';
import { buildRegistry, type BuildRegistryResult } from '../registry/builder.js';
import { logger } from '../utils/logger.js';

export interface BuildCommandOptions {
  cwd: string;
  registry?: string;
  output?: string;
}

export async function runBuild(options: BuildCommandOptions): Promise<BuildRegistryResult> {
  const spinner = ora('Building registry...').start();
  try {
    const result = await buildRegistry({
      cwd: options.cwd,
      registryFile: options.registry,
      outputDir: options.output,
    });
    spinner.succeed(`Built ${result.itemCount} registry items into ${result.outputDir}.`);
    return result;
  } catch (error) {
    spinner.fail('Registry build failed.');
    logger.error(error instanceof Error ? error.message : String(error));
    throw error;
  }
}
