import kleur from 'kleur';

/**
 * Logger that writes to stderr when `mcpMode` is active (or for errors/warnings)
 * so stdout remains strictly reserved for MCP JSON-RPC frames or machine output.
 */
let mcpMode = false;

export function setMcpMode(enabled: boolean): void {
  mcpMode = enabled;
}

function writeLine(stream: NodeJS.WriteStream, msg: string): void {
  stream.write(`${msg}\n`);
}

export const logger = {
  info(...args: unknown[]): void {
    const stream = mcpMode ? process.stderr : process.stdout;
    writeLine(stream, args.map(String).join(' '));
  },
  success(...args: unknown[]): void {
    const stream = mcpMode ? process.stderr : process.stdout;
    writeLine(stream, kleur.green(`✓ ${args.map(String).join(' ')}`));
  },
  warn(...args: unknown[]): void {
    writeLine(process.stderr, kleur.yellow(`⚠ ${args.map(String).join(' ')}`));
  },
  error(...args: unknown[]): void {
    writeLine(process.stderr, kleur.red(`✖ ${args.map(String).join(' ')}`));
  },
  break(): void {
    const stream = mcpMode ? process.stderr : process.stdout;
    stream.write('\n');
  },
};
