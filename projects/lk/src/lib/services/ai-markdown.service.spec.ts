import { TestBed } from '@angular/core/testing';
import {
  AiMarkdownService,
  escapeHtml,
  healStreamingMarkdown,
  isSafeUrl,
  normalizeCodeLanguage,
} from './ai-markdown.service';

describe('AiMarkdownService & helpers', () => {
  it('heals unclosed streaming markdown fences', () => {
    expect(healStreamingMarkdown('```ts\nconst x = 1;')).toBe('```ts\nconst x = 1;\n```');
    expect(healStreamingMarkdown('```ts\nconst x = 1;\n```')).toBe('```ts\nconst x = 1;\n```');
  });

  it('normalizes language aliases and escapes HTML', () => {
    expect(normalizeCodeLanguage('TS')).toBe('typescript');
    expect(normalizeCodeLanguage('py')).toBe('python');
    expect(normalizeCodeLanguage('')).toBe('text');
    expect(escapeHtml('<script>"test"</script>')).toBe(
      '&lt;script&gt;&quot;test&quot;&lt;/script&gt;',
    );
  });

  it('validates safe URLs and rejects javascript:/vbscript:', () => {
    expect(isSafeUrl('https://angular.dev')).toBe(true);
    expect(isSafeUrl('/docs/button')).toBe(true);
    expect(isSafeUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
  });

  it('sanitizes markdown and strips unsafe scripts and event handlers', async () => {
    const service = TestBed.configureTestingModule({}).inject(AiMarkdownService);
    const html = await service.renderMarkdown(
      '# Title\n\n[Click](javascript:alert(1)) <script>evil()</script><img src="https://example.com/a.png" onerror="evil()">',
      { streaming: true, mode: 'light' },
    );

    expect(html).toContain('<h1>Title</h1>');
    expect(html).not.toContain('<script>');
    expect(html).not.toContain('onerror');
    expect(html).not.toContain('javascript:');
  });

  it('emits dual-theme Shiki CSS variables for dark-mode compatibility', async () => {
    const service = TestBed.configureTestingModule({}).inject(AiMarkdownService);
    const html = await service.highlightCode('const x = 1;', 'typescript', 'light');
    expect(html).toContain('shiki');
    expect(html).toContain('--shiki-dark');
  });
});
