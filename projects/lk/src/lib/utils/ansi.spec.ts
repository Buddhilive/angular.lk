import { parseAnsiSegments, stripAnsi } from '../utils/ansi';

describe('ANSI parser utilities', () => {
  it('parses colored ANSI SGR sequences into styled segments', () => {
    const input = '\u001b[32mPASS\u001b[0m src/app.spec.ts';
    const segments = parseAnsiSegments(input);

    expect(segments).toHaveLength(2);
    expect(segments[0].text).toBe('PASS');
    expect(segments[0].className).toContain('text-emerald');
    expect(segments[1].text).toBe(' src/app.spec.ts');
    expect(stripAnsi(input)).toBe('PASS src/app.spec.ts');
  });

  it('handles bold and red error styles cleanly', () => {
    const segments = parseAnsiSegments('\u001b[1;31mERR!\u001b[0m');
    expect(segments[0].text).toBe('ERR!');
    expect(segments[0].className).toContain('font-semibold');
    expect(segments[0].className).toContain('text-red-500');
  });
});
