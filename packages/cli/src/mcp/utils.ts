import dedent from 'dedent';
import { getPackageManager } from '../utils/get-package-manager.js';
import type { RegistryIndexItem, RegistryItem } from '../schema/index.js';

export function formatSearchResults(
  items: Array<RegistryIndexItem & { registry: string }>,
  pagination: { total: number; offset: number; limit: number; hasMore: boolean }
): string {
  if (items.length === 0) {
    return 'No matching registry items found.';
  }

  const lines = items.map(
    (item) =>
      `- **${item.name}** (${item.type}, \`${item.registry}\`)${item.description ? `: ${item.description}` : ''}`
  );
  lines.push(
    `\nShowing ${pagination.offset + 1}–${pagination.offset + items.length} of ${pagination.total} items.${pagination.hasMore ? ` Use offset=${pagination.offset + pagination.limit} for more.` : ''}`
  );
  return lines.join('\n');
}

export function formatRegistryItems(items: RegistryItem[]): string {
  return items
    .map((item) => {
      const deps = item.dependencies?.length ? item.dependencies.join(', ') : 'none';
      const regDeps = item.registryDependencies?.length
        ? item.registryDependencies.join(', ')
        : 'none';
      const files =
        item.files
          ?.map(
            (f) =>
              `### ${f.path}\n\`\`\`ts\n${f.content ?? ''}\n\`\`\``
          )
          .join('\n\n') ?? 'No files.';

      return dedent`
        # ${item.name} (${item.type})
        ${item.description ?? ''}
        - **npm dependencies**: ${deps}
        - **registry dependencies**: ${regDeps}

        ${files}
      `;
    })
    .join('\n\n---\n\n');
}

export function formatAddCommand(items: string[], cwd: string): string {
  const pm = getPackageManager(cwd);
  const runner =
    pm === 'pnpm' ? 'pnpm dlx' : pm === 'bun' ? 'bunx' : pm === 'yarn' ? 'yarn dlx' : 'npx';
  return `${runner} @buddhilive/cli add ${items.join(' ')}`;
}

export const AUDIT_CHECKLIST = dedent`
  ## angular.lk Post-Install Audit Checklist
  1. **Imports & Aliases**: Verify all rewritten imports resolve cleanly in \`tsconfig.json\`.
  2. **Tailwind v4 Tokens**: Confirm \`styles.css\` contains \`@import "tailwindcss";\`, \`:root\` / \`.dark\` \`oklch\` variables, and \`@theme inline\`.
  3. **Build Check**: Run \`ng build\` (or \`pnpm build\`) to verify zero TypeScript or template errors.
  4. **Accessibility**: Verify keyboard navigation, focus rings, and contrast compliance (WCAG 2.2 AA).
`;
