import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import type { RegistryItemCssVars } from '../schema/index.js';

export const BASE_COLOR_CSS_VARS: Record<
  string,
  { light: Record<string, string>; dark: Record<string, string> }
> = {
  neutral: {
    light: {
      '--radius': '0.625rem',
      '--background': 'oklch(1 0 0)',
      '--foreground': 'oklch(0.145 0 0)',
      '--card': 'oklch(1 0 0)',
      '--card-foreground': 'oklch(0.145 0 0)',
      '--popover': 'oklch(1 0 0)',
      '--popover-foreground': 'oklch(0.145 0 0)',
      '--primary': 'oklch(0.205 0 0)',
      '--primary-foreground': 'oklch(0.985 0 0)',
      '--secondary': 'oklch(0.97 0 0)',
      '--secondary-foreground': 'oklch(0.205 0 0)',
      '--muted': 'oklch(0.97 0 0)',
      '--muted-foreground': 'oklch(0.556 0 0)',
      '--accent': 'oklch(0.97 0 0)',
      '--accent-foreground': 'oklch(0.205 0 0)',
      '--destructive': 'oklch(0.577 0.245 27.325)',
      '--border': 'oklch(0.922 0 0)',
      '--input': 'oklch(0.922 0 0)',
      '--ring': 'oklch(0.708 0 0)',
    },
    dark: {
      '--background': 'oklch(0.145 0 0)',
      '--foreground': 'oklch(0.985 0 0)',
      '--card': 'oklch(0.205 0 0)',
      '--card-foreground': 'oklch(0.985 0 0)',
      '--popover': 'oklch(0.205 0 0)',
      '--popover-foreground': 'oklch(0.985 0 0)',
      '--primary': 'oklch(0.922 0 0)',
      '--primary-foreground': 'oklch(0.205 0 0)',
      '--secondary': 'oklch(0.269 0 0)',
      '--secondary-foreground': 'oklch(0.985 0 0)',
      '--muted': 'oklch(0.269 0 0)',
      '--muted-foreground': 'oklch(0.708 0 0)',
      '--accent': 'oklch(0.269 0 0)',
      '--accent-foreground': 'oklch(0.985 0 0)',
      '--destructive': 'oklch(0.704 0.191 22.216)',
      '--border': 'oklch(1 0 0 / 10%)',
      '--input': 'oklch(1 0 0 / 15%)',
      '--ring': 'oklch(0.556 0 0)',
    },
  },
  slate: {
    light: {
      '--radius': '0.625rem',
      '--background': 'oklch(1 0 0)',
      '--foreground': 'oklch(0.129 0.042 264.695)',
      '--card': 'oklch(1 0 0)',
      '--card-foreground': 'oklch(0.129 0.042 264.695)',
      '--popover': 'oklch(1 0 0)',
      '--popover-foreground': 'oklch(0.129 0.042 264.695)',
      '--primary': 'oklch(0.208 0.042 265.755)',
      '--primary-foreground': 'oklch(0.984 0.003 247.858)',
      '--secondary': 'oklch(0.968 0.007 247.896)',
      '--secondary-foreground': 'oklch(0.208 0.042 265.755)',
      '--muted': 'oklch(0.968 0.007 247.896)',
      '--muted-foreground': 'oklch(0.554 0.046 257.417)',
      '--accent': 'oklch(0.968 0.007 247.896)',
      '--accent-foreground': 'oklch(0.208 0.042 265.755)',
      '--destructive': 'oklch(0.577 0.245 27.325)',
      '--border': 'oklch(0.929 0.013 255.508)',
      '--input': 'oklch(0.929 0.013 255.508)',
      '--ring': 'oklch(0.704 0.04 256.788)',
    },
    dark: {
      '--background': 'oklch(0.129 0.042 264.695)',
      '--foreground': 'oklch(0.984 0.003 247.858)',
      '--card': 'oklch(0.208 0.042 265.755)',
      '--card-foreground': 'oklch(0.984 0.003 247.858)',
      '--popover': 'oklch(0.208 0.042 265.755)',
      '--popover-foreground': 'oklch(0.984 0.003 247.858)',
      '--primary': 'oklch(0.929 0.013 255.508)',
      '--primary-foreground': 'oklch(0.208 0.042 265.755)',
      '--secondary': 'oklch(0.279 0.041 260.031)',
      '--secondary-foreground': 'oklch(0.984 0.003 247.858)',
      '--muted': 'oklch(0.279 0.041 260.031)',
      '--muted-foreground': 'oklch(0.704 0.04 256.788)',
      '--accent': 'oklch(0.279 0.041 260.031)',
      '--accent-foreground': 'oklch(0.984 0.003 247.858)',
      '--destructive': 'oklch(0.704 0.191 22.216)',
      '--border': 'oklch(1 0 0 / 10%)',
      '--input': 'oklch(1 0 0 / 15%)',
      '--ring': 'oklch(0.551 0.027 264.364)',
    },
  },
  zinc: {
    light: {
      '--radius': '0.625rem',
      '--background': 'oklch(1 0 0)',
      '--foreground': 'oklch(0.141 0.005 285.823)',
      '--card': 'oklch(1 0 0)',
      '--card-foreground': 'oklch(0.141 0.005 285.823)',
      '--popover': 'oklch(1 0 0)',
      '--popover-foreground': 'oklch(0.141 0.005 285.823)',
      '--primary': 'oklch(0.21 0.006 285.885)',
      '--primary-foreground': 'oklch(0.985 0 0)',
      '--secondary': 'oklch(0.967 0.001 286.375)',
      '--secondary-foreground': 'oklch(0.21 0.006 285.885)',
      '--muted': 'oklch(0.967 0.001 286.375)',
      '--muted-foreground': 'oklch(0.552 0.016 285.938)',
      '--accent': 'oklch(0.967 0.001 286.375)',
      '--accent-foreground': 'oklch(0.21 0.006 285.885)',
      '--destructive': 'oklch(0.577 0.245 27.325)',
      '--border': 'oklch(0.92 0.004 286.32)',
      '--input': 'oklch(0.92 0.004 286.32)',
      '--ring': 'oklch(0.705 0.015 286.067)',
    },
    dark: {
      '--background': 'oklch(0.141 0.005 285.823)',
      '--foreground': 'oklch(0.985 0 0)',
      '--card': 'oklch(0.21 0.006 285.885)',
      '--card-foreground': 'oklch(0.985 0 0)',
      '--popover': 'oklch(0.21 0.006 285.885)',
      '--popover-foreground': 'oklch(0.985 0 0)',
      '--primary': 'oklch(0.92 0.004 286.32)',
      '--primary-foreground': 'oklch(0.21 0.006 285.885)',
      '--secondary': 'oklch(0.274 0.006 286.033)',
      '--secondary-foreground': 'oklch(0.985 0 0)',
      '--muted': 'oklch(0.274 0.006 286.033)',
      '--muted-foreground': 'oklch(0.705 0.015 286.067)',
      '--accent': 'oklch(0.274 0.006 286.033)',
      '--accent-foreground': 'oklch(0.985 0 0)',
      '--destructive': 'oklch(0.704 0.191 22.216)',
      '--border': 'oklch(1 0 0 / 10%)',
      '--input': 'oklch(1 0 0 / 15%)',
      '--ring': 'oklch(0.552 0.016 285.938)',
    },
  },
  gray: {
    light: {
      '--radius': '0.625rem',
      '--background': 'oklch(1 0 0)',
      '--foreground': 'oklch(0.13 0.028 261.692)',
      '--card': 'oklch(1 0 0)',
      '--card-foreground': 'oklch(0.13 0.028 261.692)',
      '--popover': 'oklch(1 0 0)',
      '--popover-foreground': 'oklch(0.13 0.028 261.692)',
      '--primary': 'oklch(0.21 0.034 264.665)',
      '--primary-foreground': 'oklch(0.985 0.002 247.839)',
      '--secondary': 'oklch(0.967 0.003 264.542)',
      '--secondary-foreground': 'oklch(0.21 0.034 264.665)',
      '--muted': 'oklch(0.967 0.003 264.542)',
      '--muted-foreground': 'oklch(0.551 0.027 264.364)',
      '--accent': 'oklch(0.967 0.003 264.542)',
      '--accent-foreground': 'oklch(0.21 0.034 264.665)',
      '--destructive': 'oklch(0.577 0.245 27.325)',
      '--border': 'oklch(0.928 0.006 264.531)',
      '--input': 'oklch(0.928 0.006 264.531)',
      '--ring': 'oklch(0.707 0.022 261.325)',
    },
    dark: {
      '--background': 'oklch(0.13 0.028 261.692)',
      '--foreground': 'oklch(0.985 0.002 247.839)',
      '--card': 'oklch(0.21 0.034 264.665)',
      '--card-foreground': 'oklch(0.985 0.002 247.839)',
      '--popover': 'oklch(0.21 0.034 264.665)',
      '--popover-foreground': 'oklch(0.985 0.002 247.839)',
      '--primary': 'oklch(0.928 0.006 264.531)',
      '--primary-foreground': 'oklch(0.21 0.034 264.665)',
      '--secondary': 'oklch(0.278 0.033 256.848)',
      '--secondary-foreground': 'oklch(0.985 0.002 247.839)',
      '--muted': 'oklch(0.278 0.033 256.848)',
      '--muted-foreground': 'oklch(0.707 0.022 261.325)',
      '--accent': 'oklch(0.278 0.033 256.848)',
      '--accent-foreground': 'oklch(0.985 0.002 247.839)',
      '--destructive': 'oklch(0.704 0.191 22.216)',
      '--border': 'oklch(1 0 0 / 10%)',
      '--input': 'oklch(1 0 0 / 15%)',
      '--ring': 'oklch(0.551 0.027 264.364)',
    },
  },
  stone: {
    light: {
      '--radius': '0.625rem',
      '--background': 'oklch(1 0 0)',
      '--foreground': 'oklch(0.147 0.004 49.25)',
      '--card': 'oklch(1 0 0)',
      '--card-foreground': 'oklch(0.147 0.004 49.25)',
      '--popover': 'oklch(1 0 0)',
      '--popover-foreground': 'oklch(0.147 0.004 49.25)',
      '--primary': 'oklch(0.216 0.006 56.043)',
      '--primary-foreground': 'oklch(0.985 0.001 106.423)',
      '--secondary': 'oklch(0.97 0.001 106.424)',
      '--secondary-foreground': 'oklch(0.216 0.006 56.043)',
      '--muted': 'oklch(0.97 0.001 106.424)',
      '--muted-foreground': 'oklch(0.553 0.013 58.071)',
      '--accent': 'oklch(0.97 0.001 106.424)',
      '--accent-foreground': 'oklch(0.216 0.006 56.043)',
      '--destructive': 'oklch(0.577 0.245 27.325)',
      '--border': 'oklch(0.923 0.003 48.717)',
      '--input': 'oklch(0.923 0.003 48.717)',
      '--ring': 'oklch(0.709 0.01 56.259)',
    },
    dark: {
      '--background': 'oklch(0.147 0.004 49.25)',
      '--foreground': 'oklch(0.985 0.001 106.423)',
      '--card': 'oklch(0.216 0.006 56.043)',
      '--card-foreground': 'oklch(0.985 0.001 106.423)',
      '--popover': 'oklch(0.216 0.006 56.043)',
      '--popover-foreground': 'oklch(0.985 0.001 106.423)',
      '--primary': 'oklch(0.923 0.003 48.717)',
      '--primary-foreground': 'oklch(0.216 0.006 56.043)',
      '--secondary': 'oklch(0.268 0.007 34.298)',
      '--secondary-foreground': 'oklch(0.985 0.001 106.423)',
      '--muted': 'oklch(0.268 0.007 34.298)',
      '--muted-foreground': 'oklch(0.709 0.01 56.259)',
      '--accent': 'oklch(0.268 0.007 34.298)',
      '--accent-foreground': 'oklch(0.985 0.001 106.423)',
      '--destructive': 'oklch(0.704 0.191 22.216)',
      '--border': 'oklch(1 0 0 / 10%)',
      '--input': 'oklch(1 0 0 / 15%)',
      '--ring': 'oklch(0.553 0.013 58.071)',
    },
  },
};

const THEME_INLINE_BLOCK = `@theme inline {
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
}`;

function formatVarsBlock(selector: string, vars: Record<string, string>): string {
  const lines = Object.entries(vars).map(([k, v]) => {
    const key = k.startsWith('--') ? k : `--${k}`;
    return `  ${key}: ${v};`;
  });
  return `${selector} {\n${lines.join('\n')}\n}`;
}

export function updateTailwindCss(
  cssFilePath: string,
  options: {
    baseColor?: string;
    cssVars?: RegistryItemCssVars;
    includeBaseTemplate?: boolean;
  }
): void {
  const dir = path.dirname(cssFilePath);
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }

  let content = existsSync(cssFilePath) ? readFileSync(cssFilePath, 'utf8') : '';

  if (options.includeBaseTemplate) {
    if (!content.includes('@import "tailwindcss"') && !content.includes("@import 'tailwindcss'")) {
      content = `@import "tailwindcss";\n\n${content}`.trimStart();
    }
    if (!content.includes('@custom-variant dark')) {
      content = `${content.trimEnd()}\n\n@custom-variant dark (&:is(.dark *));\n`;
    }
  }

  const palette = options.baseColor
    ? BASE_COLOR_CSS_VARS[options.baseColor] ?? BASE_COLOR_CSS_VARS['neutral']
    : undefined;

  const lightVars = {
    ...(palette?.light ?? {}),
    ...(options.cssVars?.light ?? {}),
  };
  const darkVars = {
    ...(palette?.dark ?? {}),
    ...(options.cssVars?.dark ?? {}),
  };

  if (Object.keys(lightVars).length > 0 && !content.includes('--background:')) {
    content = `${content.trimEnd()}\n\n${formatVarsBlock(':root', lightVars)}\n`;
  }
  if (Object.keys(darkVars).length > 0 && !content.includes('.dark {')) {
    content = `${content.trimEnd()}\n\n${formatVarsBlock('.dark', darkVars)}\n`;
  }
  if (options.includeBaseTemplate && !content.includes('@theme inline')) {
    content = `${content.trimEnd()}\n\n${THEME_INLINE_BLOCK}\n`;
  }

  writeFileSync(cssFilePath, `${content.trimEnd()}\n`, 'utf8');
}
