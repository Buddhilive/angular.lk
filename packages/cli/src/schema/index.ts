import { z } from 'zod';

export const REGISTRY_ITEM_TYPES = [
  'registry:ui',
  'registry:block',
  'registry:lib',
  'registry:service',
  'registry:style',
  'registry:theme',
  'registry:file',
  'registry:page',
] as const;

export const registryItemTypeSchema = z.enum(REGISTRY_ITEM_TYPES);
export type RegistryItemType = z.infer<typeof registryItemTypeSchema>;

export const registryItemFileSchema = z.object({
  path: z.string().min(1),
  content: z.string().optional(),
  type: registryItemTypeSchema,
  target: z.string().min(1).optional(),
});
export type RegistryItemFile = z.infer<typeof registryItemFileSchema>;

export const registryItemCssVarsSchema = z.object({
  theme: z.record(z.string(), z.string()).optional(),
  light: z.record(z.string(), z.string()).optional(),
  dark: z.record(z.string(), z.string()).optional(),
});
export type RegistryItemCssVars = z.infer<typeof registryItemCssVarsSchema>;

export const registryItemSchema = z.object({
  $schema: z.string().optional(),
  name: z
    .string()
    .min(1)
    .regex(/^[a-z0-9][a-z0-9-_]*$/i, 'Item name must be alphanumeric with hyphens or underscores'),
  type: registryItemTypeSchema,
  title: z.string().optional(),
  description: z.string().optional(),
  author: z.string().optional(),
  dependencies: z.array(z.string()).optional(),
  devDependencies: z.array(z.string()).optional(),
  registryDependencies: z.array(z.string()).optional(),
  files: z.array(registryItemFileSchema).optional(),
  cssVars: registryItemCssVarsSchema.optional(),
  css: z.record(z.string(), z.unknown()).optional(),
  meta: z.record(z.string(), z.unknown()).optional(),
  categories: z.array(z.string()).optional(),
});
export type RegistryItem = z.infer<typeof registryItemSchema>;

export const registrySchema = z.object({
  $schema: z.string().optional(),
  name: z.string().min(1),
  homepage: z.string().optional(),
  items: z.array(registryItemSchema),
});
export type Registry = z.infer<typeof registrySchema>;

export const registryIndexItemSchema = registryItemSchema.omit({ files: true }).extend({
  files: z
    .array(
      z.object({
        path: z.string(),
        type: registryItemTypeSchema,
        target: z.string().optional(),
      })
    )
    .optional(),
});
export type RegistryIndexItem = z.infer<typeof registryIndexItemSchema>;

export const registryIndexSchema = z.object({
  name: z.string(),
  homepage: z.string().optional(),
  items: z.array(registryIndexItemSchema),
});
export type RegistryIndex = z.infer<typeof registryIndexSchema>;

export const registryConfigItemSchema = z.union([
  z.string().refine((val) => val.includes('{name}'), {
    message: 'Registry URL template must include "{name}" placeholder',
  }),
  z.object({
    url: z.string().refine((val) => val.includes('{name}'), {
      message: 'Registry URL template must include "{name}" placeholder',
    }),
    headers: z.record(z.string(), z.string()).optional(),
    params: z.record(z.string(), z.string()).optional(),
  }),
]);
export type RegistryConfigItem = z.infer<typeof registryConfigItemSchema>;

export const STYLE_PRESETS = [
  'vega',
  'nova',
  'maia',
  'lyra',
  'luma',
  'mira',
  'rhea',
  'sera',
] as const;

export const BASE_COLORS = [
  'neutral',
  'stone',
  'zinc',
  'gray',
  'slate',
] as const;

export const rawConfigSchema = z.object({
  $schema: z.string().optional(),
  style: z.string().default('vega'),
  tailwind: z.object({
    config: z.string().optional(),
    css: z.string().min(1),
    baseColor: z.string().default('neutral'),
    cssVariables: z.boolean().default(true),
    prefix: z.string().optional(),
  }),
  iconLibrary: z.string().default('@lucide/angular'),
  aliases: z.object({
    components: z.string().min(1),
    utils: z.string().min(1),
    ui: z.string().optional(),
    blocks: z.string().optional(),
    services: z.string().optional(),
    tokens: z.string().optional(),
  }),
  registries: z.record(z.string(), registryConfigItemSchema).optional(),
});
export type RawConfig = z.infer<typeof rawConfigSchema>;

export interface ResolvedPaths {
  cwd: string;
  tailwindConfig: string;
  tailwindCss: string;
  utils: string;
  components: string;
  ui: string;
  blocks: string;
  services: string;
  tokens: string;
}

export interface ComponentsConfig extends RawConfig {
  resolvedPaths: ResolvedPaths;
}
