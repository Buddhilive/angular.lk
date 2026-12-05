import { type Type } from '@angular/core';

export type ChartConfigItem = {
  label?: string;
  icon?: Type<unknown>;
} & (
  | { color?: string; theme?: never }
  | { color?: never; theme: { light: string; dark: string } }
);

export type ChartConfig = Record<string, ChartConfigItem>;

let sharedCanvasCtx: CanvasRenderingContext2D | null | undefined;

function getColorNormalizerCtx(doc: Document): CanvasRenderingContext2D | null {
  if (sharedCanvasCtx !== undefined) return sharedCanvasCtx;
  try {
    const canvas = doc.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    sharedCanvasCtx = canvas.getContext('2d');
  } catch {
    sharedCanvasCtx = null;
  }
  return sharedCanvasCtx;
}

/**
 * Resolves CSS custom properties (`var(--chart-1)`) and normalizes modern CSS color
 * functions (`oklch(...)`) for ECharts Canvas/SVG rendering when supported by the browser.
 */
export function resolveCssColor(
  raw: string,
  hostEl: HTMLElement | null,
  doc: Document,
): string {
  if (!raw) return raw;
  let value = raw.trim();

  const varMatch = /^var\(\s*(--[^,\s)]+)\s*(?:,\s*([^)]+))?\)$/.exec(value);
  if (varMatch && typeof getComputedStyle === 'function') {
    const target = hostEl ?? doc.documentElement;
    const computedVal = getComputedStyle(target).getPropertyValue(varMatch[1]).trim();
    value = computedVal || varMatch[2]?.trim() || value;
  }

  const ctx = getColorNormalizerCtx(doc);
  if (ctx) {
    ctx.fillStyle = '#000000';
    ctx.fillStyle = value;
    return ctx.fillStyle;
  }

  return value;
}

export function buildChartCssVars(
  config: ChartConfig,
  isDark: boolean,
  hostEl: HTMLElement | null,
  doc: Document,
): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const [key, item] of Object.entries(config)) {
    const rawColor = item.theme ? (isDark ? item.theme.dark : item.theme.light) : item.color;
    if (rawColor) {
      vars[`--color-${key}`] = resolveCssColor(rawColor, hostEl, doc);
    }
  }
  return vars;
}

export interface ChartThemeTokens {
  foreground: string;
  mutedForeground: string;
  border: string;
  background: string;
  popover: string;
  popoverForeground: string;
  palette: string[];
}

export function readChartThemeTokens(hostEl: HTMLElement | null, doc: Document): ChartThemeTokens {
  return {
    foreground: resolveCssColor('var(--foreground, #0a0a0a)', hostEl, doc),
    mutedForeground: resolveCssColor('var(--muted-foreground, #737373)', hostEl, doc),
    border: resolveCssColor('var(--border, #e5e5e5)', hostEl, doc),
    background: resolveCssColor('var(--background, #ffffff)', hostEl, doc),
    popover: resolveCssColor('var(--popover, #ffffff)', hostEl, doc),
    popoverForeground: resolveCssColor('var(--popover-foreground, #0a0a0a)', hostEl, doc),
    palette: [
      resolveCssColor('var(--chart-1, #2563eb)', hostEl, doc),
      resolveCssColor('var(--chart-2, #16a34a)', hostEl, doc),
      resolveCssColor('var(--chart-3, #eab308)', hostEl, doc),
      resolveCssColor('var(--chart-4, #9333ea)', hostEl, doc),
      resolveCssColor('var(--chart-5, #e11d48)', hostEl, doc),
    ],
  };
}
