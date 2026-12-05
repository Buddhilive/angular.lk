import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { createServer } from '../mcp/index.js';
import { setMcpMode } from '../utils/logger.js';

export async function runMcp(cwd: string = process.cwd()): Promise<void> {
  setMcpMode(true);
  const server = createServer(cwd);
  const transport = new StdioServerTransport();
  await server.connect(transport);
}
