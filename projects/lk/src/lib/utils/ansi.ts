export interface AnsiSegment {
  readonly text: string;
  readonly className: string;
}

const FG_CLASSES: Record<number, string> = {
  30: 'text-zinc-900 dark:text-zinc-300',
  31: 'text-red-500',
  32: 'text-emerald-500',
  33: 'text-amber-500',
  34: 'text-blue-500',
  35: 'text-purple-500',
  36: 'text-cyan-500',
  37: 'text-zinc-200',
  90: 'text-zinc-500',
  91: 'text-red-400',
  92: 'text-emerald-400',
  93: 'text-amber-400',
  94: 'text-blue-400',
  95: 'text-purple-400',
  96: 'text-cyan-400',
  97: 'text-white',
};

const BG_CLASSES: Record<number, string> = {
  40: 'bg-zinc-900',
  41: 'bg-red-500/20',
  42: 'bg-emerald-500/20',
  43: 'bg-amber-500/20',
  44: 'bg-blue-500/20',
  45: 'bg-purple-500/20',
  46: 'bg-cyan-500/20',
  47: 'bg-zinc-200/20',
};

/**
 * Parses ANSI SGR escape sequences into safe text/class segments without raw HTML injection.
 */
export function parseAnsiSegments(input: string): AnsiSegment[] {
  if (!input) return [];

  // eslint-disable-next-line no-control-regex
  const ansiRegex = /\x1b\[([0-9;]*)m/g;
  const segments: AnsiSegment[] = [];

  let bold = false;
  let dim = false;
  let italic = false;
  let underline = false;
  let fg = '';
  let bg = '';
  let lastIndex = 0;

  const buildClass = (): string => {
    const parts: string[] = [];
    if (bold) parts.push('font-semibold');
    if (dim) parts.push('opacity-60');
    if (italic) parts.push('italic');
    if (underline) parts.push('underline');
    if (fg) parts.push(fg);
    if (bg) parts.push(bg);
    return parts.join(' ');
  };

  let match: RegExpExecArray | null;
  while ((match = ansiRegex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        text: input.slice(lastIndex, match.index),
        className: buildClass(),
      });
    }

    const codes = (match[1] ?? '')
      .split(';')
      .filter((c) => c.length > 0)
      .map((c) => Number.parseInt(c, 10));

    if (codes.length === 0) {
      codes.push(0);
    }

    for (const code of codes) {
      if (code === 0) {
        bold = false;
        dim = false;
        italic = false;
        underline = false;
        fg = '';
        bg = '';
      } else if (code === 1) {
        bold = true;
      } else if (code === 2) {
        dim = true;
      } else if (code === 3) {
        italic = true;
      } else if (code === 4) {
        underline = true;
      } else if (code === 22) {
        bold = false;
        dim = false;
      } else if (code === 23) {
        italic = false;
      } else if (code === 24) {
        underline = false;
      } else if (code === 39) {
        fg = '';
      } else if (code === 49) {
        bg = '';
      } else if (FG_CLASSES[code]) {
        fg = FG_CLASSES[code]!;
      } else if (BG_CLASSES[code]) {
        bg = BG_CLASSES[code]!;
      }
    }

    lastIndex = ansiRegex.lastIndex;
  }

  if (lastIndex < input.length) {
    segments.push({
      text: input.slice(lastIndex),
      className: buildClass(),
    });
  }

  return segments;
}

export function stripAnsi(input: string): string {
  // eslint-disable-next-line no-control-regex
  return input.replace(/\x1b\[[0-9;]*m/g, '');
}
