export type StyleName =
  | 'vega'
  | 'nova'
  | 'maia'
  | 'lyra'
  | 'luma'
  | 'mira'
  | 'rhea'
  | 'sera';

export interface StylePreset {
  readonly name: StyleName;
  readonly title: string;
  readonly description: string;
  readonly radius: string;
  readonly spacingUnit: string;
}

/**
 * All 8 Shadcn v4 style presets controlling corner radius and spatial density.
 */
export const STYLE_PRESETS: readonly StylePreset[] = [
  {
    name: 'vega',
    title: 'Vega',
    description: 'Clean, neutral, and familiar',
    radius: '0.625rem',
    spacingUnit: '0.25rem',
  },
  {
    name: 'nova',
    title: 'Nova',
    description: 'Reduced padding and margins',
    radius: '0.5rem',
    spacingUnit: '0.225rem',
  },
  {
    name: 'maia',
    title: 'Maia',
    description: 'Rounded, with generous spacing',
    radius: '0.875rem',
    spacingUnit: '0.275rem',
  },
  {
    name: 'lyra',
    title: 'Lyra',
    description: 'Boxy and sharp. For mono fonts',
    radius: '0.125rem',
    spacingUnit: '0.25rem',
  },
  {
    name: 'mira',
    title: 'Mira',
    description: 'Made for compact interfaces',
    radius: '0.375rem',
    spacingUnit: '0.2rem',
  },
  {
    name: 'luma',
    title: 'Luma',
    description: 'Fluid, luminous, and soft',
    radius: '1rem',
    spacingUnit: '0.2625rem',
  },
  {
    name: 'sera',
    title: 'Sera',
    description: 'Editorial and typographic',
    radius: '0.25rem',
    spacingUnit: '0.25rem',
  },
  {
    name: 'rhea',
    title: 'Rhea',
    description: 'Like Luma but compact',
    radius: '0.875rem',
    spacingUnit: '0.225rem',
  },
] as const;
