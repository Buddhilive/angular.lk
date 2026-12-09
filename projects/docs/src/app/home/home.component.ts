import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideArrowRight,
  LucideCheck,
  LucideCopy,
  LucideRotateCcw,
  LucideTerminal,
} from '@lucide/angular';
import {
  LkButton,
  LkCard,
  LkCardContent,
  LkCardDescription,
  LkCardFooter,
  LkCardHeader,
  LkCardTitle,
  LkCheckbox,
  LkIcon,
  LkInput,
  LkKbd,
  LkKbdGroup,
  LkLabel,
  LkProgress,
  LkSeparator,
  LkSlider,
  LkSwitch,
  LkTabs,
  LkTabsContent,
  LkTabsList,
  LkTabsTrigger,
  ThemeService,
} from 'lk';

interface QuickGuideLink {
  readonly title: string;
  readonly description: string;
  readonly route: string;
  readonly count: string;
}

interface FeaturedComponentLink {
  readonly name: string;
  readonly summary: string;
  readonly route: string;
  readonly stage: string;
}

interface PillarItem {
  readonly index: string;
  readonly title: string;
  readonly description: string;
  readonly route: string;
  readonly routeLabel: string;
}

interface ThemeSwatchOption {
  readonly name: string;
  readonly label: string;
  readonly swatch: string;
}

@Component({
  selector: 'app-home',
  imports: [
    RouterLink,
    LkButton,
    LkCard,
    LkCardContent,
    LkCardDescription,
    LkCardFooter,
    LkCardHeader,
    LkCardTitle,
    LkCheckbox,
    LkIcon,
    LkInput,
    LkKbd,
    LkKbdGroup,
    LkLabel,
    LkProgress,
    LkSeparator,
    LkSlider,
    LkSwitch,
    LkTabs,
    LkTabsContent,
    LkTabsList,
    LkTabsTrigger,
  ],
  template: `
    <div class="bg-background text-foreground">
      <!-- Hero -->
      <section class="border-b border-border">
        <div class="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-wider text-muted-foreground uppercase lg:hidden">
            <a
              routerLink="/get-started/installation"
              class="text-foreground underline-offset-4 hover:underline"
            >
              Get Started
            </a>
            <span aria-hidden="true">/</span>
            <a routerLink="/components" class="underline-offset-4 hover:text-foreground hover:underline">
              Components
            </a>
            <span aria-hidden="true">/</span>
            <a routerLink="/blocks" class="underline-offset-4 hover:text-foreground hover:underline">
              Blocks
            </a>
            <span aria-hidden="true">/</span>
            <a
              routerLink="/data-visualization"
              class="underline-offset-4 hover:text-foreground hover:underline"
            >
              Charts
            </a>
            <span aria-hidden="true">/</span>
            <a
              routerLink="/ai-chat-ui"
              class="underline-offset-4 hover:text-foreground hover:underline"
            >
              AI Chat UI
            </a>
            <span aria-hidden="true">/</span>
            <a
              routerLink="/examples/chat-ui"
              class="underline-offset-4 hover:text-foreground hover:underline"
            >
              Examples
            </a>
          </div>

          <p
            class="mt-4 font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase lg:mt-0"
          >
            Angular Layout Kit · Angular · Tailwind CSS v4
          </p>

          <h1
            class="mt-4 max-w-3xl text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.06] font-semibold tracking-tight text-foreground [text-wrap:balance]"
          >
            Accessible UI components built for Angular.
          </h1>

          <p class="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            A Shadcn-inspired component library and CLI for Angular. Built with native HTML
            elements first, signal-native state, Signal Forms, and Tailwind CSS v4 oklch tokens.
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-3">
            <a lkButton routerLink="/get-started/installation" size="lg">
              Browse Guides
              <lk-icon [icon]="arrowRightIcon" size="sm" />
            </a>
            <a lkButton routerLink="/components" variant="outline" size="lg">Components</a>

            <div
              class="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-muted/50 px-3 font-mono text-xs text-foreground sm:text-sm"
            >
              <lk-icon [icon]="terminalIcon" size="sm" class="text-muted-foreground" />
              <code class="select-all whitespace-nowrap">{{ cliInitCommand }}</code>
              <button
                type="button"
                (click)="copyCliCommand()"
                class="ml-1 inline-flex size-7 shrink-0 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-background hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                [attr.aria-label]="copiedCli() ? 'Copied init command' : 'Copy init command'"
              >
                <lk-icon [icon]="copiedCli() ? checkIcon : copyIcon" size="sm" />
              </button>
            </div>
          </div>

          <!-- Inline typographic metrics (no pill chips or boxed KPIs) -->
          <dl
            class="mt-12 grid grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-border"
          >
            <div class="sm:pr-6">
              <dt class="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                UI Components
              </dt>
              <dd class="mt-1 font-mono text-2xl font-semibold tracking-tight tabular-nums">61</dd>
            </div>
            <div class="sm:px-6">
              <dt class="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Pre-built Blocks
              </dt>
              <dd class="mt-1 font-mono text-2xl font-semibold tracking-tight tabular-nums">27</dd>
            </div>
            <div class="sm:px-6">
              <dt class="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Chart Variants
              </dt>
              <dd class="mt-1 font-mono text-2xl font-semibold tracking-tight tabular-nums">71</dd>
            </div>
            <div class="sm:pl-6">
              <dt class="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Color Themes
              </dt>
              <dd class="mt-1 font-mono text-2xl font-semibold tracking-tight tabular-nums">24</dd>
            </div>
          </dl>
        </div>
      </section>

      <!-- Live Interactive Workbench & Guides Directory -->
      <section class="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-16 lg:px-8">
        <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 class="text-2xl font-semibold tracking-tight sm:text-3xl">
              Live Component Workbench
            </h2>
            <p class="mt-1.5 max-w-2xl text-sm text-muted-foreground sm:text-base">
              Every control below is powered by <code class="font-mono text-foreground">lk</code>
              components. Switch accent tokens and radius presets to preview live light and dark
              contrast.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-4">
            <div class="flex items-center gap-1.5" role="group" aria-label="Accent color theme">
              @for (item of themeOptions; track item.name) {
                <button
                  type="button"
                  (click)="workbenchTheme.set(item.name)"
                  [attr.aria-label]="'Preview ' + item.label + ' theme'"
                  [attr.aria-pressed]="workbenchTheme() === item.name"
                  class="inline-flex size-6 items-center justify-center rounded-full border transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  [class]="
                    workbenchTheme() === item.name
                      ? 'scale-110 border-foreground ring-2 ring-ring/30'
                      : 'border-border hover:scale-105'
                  "
                >
                  <span
                    class="size-3.5 rounded-full"
                    [style.background]="item.swatch"
                    aria-hidden="true"
                  ></span>
                </button>
              }
            </div>

            <div class="flex items-center gap-1 border-l border-border pl-4" role="group" aria-label="Radius preset">
              @for (preset of styleOptions; track preset) {
                <button
                  type="button"
                  (click)="workbenchStyle.set(preset)"
                  [attr.aria-pressed]="workbenchStyle() === preset"
                  class="rounded-md px-2 py-1 font-mono text-xs capitalize transition-colors focus-visible:outline-2 focus-visible:outline-ring"
                  [class]="
                    workbenchStyle() === preset
                      ? 'bg-foreground text-background font-medium'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  "
                >
                  {{ preset }}
                </button>
              }
            </div>
          </div>
        </div>

        <div class="mt-8 grid gap-6 lg:grid-cols-12">
          <!-- Interactive Showcase Card -->
          <div
            class="lg:col-span-7"
            [class.dark]="isDark()"
            [attr.data-theme]="workbenchTheme()"
            [attr.data-style]="workbenchStyle()"
          >
            <lk-card class="h-full justify-between">
              <lk-card-header>
                <lk-card-title>{{ workspaceTitle() || 'acme-design-system' }}</lk-card-title>
                <lk-card-description>
                  Scoped preview · theme={{ workbenchTheme() }} · style={{ workbenchStyle() }} ·
                  mode={{ themeService.resolvedMode() }}
                </lk-card-description>
              </lk-card-header>

              <lk-card-content>
                <lk-tabs [(value)]="activeTab">
                  <lk-tabs-list>
                    <button lkTabsTrigger value="workspace">Workspace</button>
                    <button lkTabsTrigger value="cli">CLI &amp; Shortcuts</button>
                  </lk-tabs-list>

                  <lk-tabs-content value="workspace" class="mt-4 space-y-5">
                    <div class="grid gap-4 sm:grid-cols-2">
                      <div class="space-y-2">
                        <label lkLabel for="home-project-name">Project name</label>
                        <input
                          lkInput
                          id="home-project-name"
                          type="text"
                          [value]="workspaceTitle()"
                          (input)="onWorkspaceTitleInput($event)"
                          placeholder="acme-design-system"
                        />
                      </div>

                      <div class="space-y-2">
                        <div class="flex items-center justify-between">
                          <span class="text-sm font-medium">Token coverage</span>
                          <span class="font-mono text-xs text-muted-foreground tabular-nums">
                            {{ coveragePercent() }}%
                          </span>
                        </div>
                        <div class="pt-1.5">
                          <lk-slider
                            [(value)]="coverageValue"
                            [minValue]="10"
                            [maxValue]="100"
                            [step]="5"
                            aria-label="Token coverage percentage"
                          />
                        </div>
                        <lk-progress [value]="coveragePercent()" />
                      </div>
                    </div>

                    <lk-separator />

                    <div class="grid gap-3 sm:grid-cols-2">
                      <div
                        class="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/30 px-3.5 py-2.5"
                      >
                        <label lkLabel for="home-switch-forms" class="cursor-pointer">
                          Signal Forms adapters
                        </label>
                        <lk-switch id="home-switch-forms" [(checked)]="signalFormsEnabled" />
                      </div>

                      <div
                        class="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/30 px-3.5 py-2.5"
                      >
                        <label lkLabel for="home-switch-native" class="cursor-pointer">
                          Native dialog &amp; popover
                        </label>
                        <lk-switch id="home-switch-native" [(checked)]="nativePrimitivesEnabled" />
                      </div>
                    </div>

                    <div class="flex flex-wrap items-center gap-5 pt-1">
                      <div class="flex items-center gap-2">
                        <lk-checkbox id="home-check-wcag" [(checked)]="wcagChecked" />
                        <label lkLabel for="home-check-wcag" class="cursor-pointer">
                          WCAG 2.2 AA contrast
                        </label>
                      </div>
                      <div class="flex items-center gap-2">
                        <lk-checkbox id="home-check-rtl" [(checked)]="rtlChecked" />
                        <label lkLabel for="home-check-rtl" class="cursor-pointer">
                          Logical RTL CSS
                        </label>
                      </div>
                    </div>
                  </lk-tabs-content>

                  <lk-tabs-content value="cli" class="mt-4 space-y-4">
                    <div class="rounded-lg border border-border bg-muted/40 p-4 font-mono text-xs">
                      <div class="flex items-center justify-between gap-2 text-muted-foreground">
                        <span>Add components with transitive registry deps</span>
                        <button
                          type="button"
                          (click)="copyAddCommand()"
                          class="inline-flex items-center gap-1 rounded px-2 py-0.5 text-foreground transition-colors hover:bg-background"
                        >
                          <lk-icon [icon]="copiedAdd() ? checkIcon : copyIcon" size="xs" />
                          <span>{{ copiedAdd() ? 'Copied' : 'Copy' }}</span>
                        </button>
                      </div>
                      <pre class="mt-2 overflow-x-auto text-foreground"><code>{{ cliAddCommand }}</code></pre>
                    </div>

                    <div class="grid gap-3 sm:grid-cols-2">
                      <div
                        class="flex items-center justify-between rounded-lg border border-border px-3.5 py-2.5 text-sm"
                      >
                        <span class="text-muted-foreground">Open docs search</span>
                        <lk-kbd-group>
                          <kbd lkKbd>Ctrl</kbd>
                          <kbd lkKbd>K</kbd>
                        </lk-kbd-group>
                      </div>
                      <div
                        class="flex items-center justify-between rounded-lg border border-border px-3.5 py-2.5 text-sm"
                      >
                        <span class="text-muted-foreground">CLI MCP server</span>
                        <lk-kbd-group>
                          <kbd lkKbd>lk</kbd>
                          <kbd lkKbd>mcp</kbd>
                        </lk-kbd-group>
                      </div>
                    </div>
                  </lk-tabs-content>
                </lk-tabs>
              </lk-card-content>

              <lk-card-footer class="justify-between gap-3 border-t border-border pt-4">
                <p class="text-xs text-muted-foreground">
                  @if (savedNotice()) {
                    {{ savedNotice() }}
                  } @else {
                    Signal state synced:
                    {{ signalFormsEnabled() ? 'Signal Forms' : 'Reactive' }} ·
                    {{ coveragePercent() }}% target
                  }
                </p>
                <div class="flex items-center gap-2">
                  <button lkButton type="button" variant="ghost" size="sm" (click)="resetWorkbench()">
                    <lk-icon [icon]="resetIcon" size="sm" />
                    Reset
                  </button>
                  <button lkButton type="button" size="sm" (click)="saveWorkbench()">
                    Save preset
                  </button>
                </div>
              </lk-card-footer>
            </lk-card>
          </div>

          <!-- Guide Categories Directory -->
          <div class="flex flex-col justify-between gap-4 lg:col-span-5">
            <div class="divide-y divide-border rounded-xl border border-border bg-card">
              @for (guide of guideSections; track guide.route) {
                <a
                  [routerLink]="guide.route"
                  class="group flex items-start justify-between gap-4 px-5 py-4 transition-colors first:rounded-t-xl last:rounded-b-xl hover:bg-muted/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
                >
                  <div class="min-w-0">
                    <div class="flex items-baseline gap-2.5">
                      <span class="font-medium text-card-foreground group-hover:underline">
                        {{ guide.title }}
                      </span>
                      <span class="font-mono text-xs text-muted-foreground">
                        {{ guide.count }}
                      </span>
                    </div>
                    <p class="mt-1 text-sm text-muted-foreground">{{ guide.description }}</p>
                  </div>
                  <lk-icon
                    [icon]="arrowRightIcon"
                    size="sm"
                    class="mt-0.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
                  />
                </a>
              }
            </div>

            <div class="rounded-xl border border-border bg-muted/30 p-5">
              <div class="flex items-center justify-between">
                <h3 class="text-sm font-medium text-foreground">Popular Components</h3>
                <a
                  routerLink="/components"
                  class="text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                  View all 61
                </a>
              </div>
              <div class="mt-3 grid grid-cols-2 gap-2">
                @for (comp of featuredComponents; track comp.route) {
                  <a
                    [routerLink]="comp.route"
                    class="rounded-md border border-border bg-card px-3 py-2 transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-sm font-medium">{{ comp.name }}</span>
                      <span class="font-mono text-[11px] text-muted-foreground">
                        {{ comp.stage }}
                      </span>
                    </div>
                    <p class="mt-0.5 truncate text-xs text-muted-foreground">{{ comp.summary }}</p>
                  </a>
                }
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Architecture Pillars -->
      <section class="border-t border-border bg-muted/20">
        <div class="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-16 lg:px-8">
          <div class="max-w-2xl">
            <h2 class="text-2xl font-semibold tracking-tight sm:text-3xl">
              Architecture &amp; Conventions
            </h2>
            <p class="mt-1.5 text-sm text-muted-foreground sm:text-base">
              Engineered for tree-shaking, zero-runtime styling overhead, and clean ownership of
              component source code.
            </p>
          </div>

          <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            @for (pillar of pillars; track pillar.index) {
              <div
                class="flex flex-col justify-between rounded-xl border border-border bg-card p-5 text-card-foreground"
              >
                <div>
                  <span class="font-mono text-xs text-muted-foreground">{{ pillar.index }}</span>
                  <h3 class="mt-2 text-base font-semibold tracking-tight">{{ pillar.title }}</h3>
                  <p class="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {{ pillar.description }}
                  </p>
                </div>
                <a
                  [routerLink]="pillar.route"
                  class="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-foreground underline-offset-4 hover:underline"
                >
                  {{ pillar.routeLabel }}
                  <lk-icon [icon]="arrowRightIcon" size="xs" />
                </a>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="border-t border-border">
        <div
          class="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:px-6 lg:px-8"
        >
          <p>
            <strong class="font-semibold text-foreground">angular.lk</strong> · Angular Layout Kit ·
            MIT License
          </p>
          <nav aria-label="Footer" class="flex flex-wrap items-center gap-5">
            <a routerLink="/" class="transition-colors hover:text-foreground">Home</a>
            <a routerLink="/get-started/installation" class="transition-colors hover:text-foreground">
              Guides
            </a>
            <a routerLink="/components" class="transition-colors hover:text-foreground">
              Components
            </a>
            <a routerLink="/blocks" class="transition-colors hover:text-foreground">Blocks</a>
            <a routerLink="/data-visualization" class="transition-colors hover:text-foreground">
              Charts
            </a>
            <a routerLink="/ai-chat-ui" class="transition-colors hover:text-foreground">
              AI Chat UI
            </a>
            <a
              href="https://github.com/buddhilive/angular.lk"
              target="_blank"
              rel="noopener noreferrer"
              class="transition-colors hover:text-foreground"
            >
              GitHub
            </a>
          </nav>
        </div>
      </footer>
    </div>
  `,
})
export class HomeComponent {
  protected readonly themeService = inject(ThemeService);

  protected readonly arrowRightIcon = LucideArrowRight;
  protected readonly checkIcon = LucideCheck;
  protected readonly copyIcon = LucideCopy;
  protected readonly resetIcon = LucideRotateCcw;
  protected readonly terminalIcon = LucideTerminal;

  protected readonly cliInitCommand = 'npx @buddhilive/cli init';
  protected readonly cliAddCommand =
    'npx @buddhilive/cli add button card dialog tabs switch';

  protected readonly copiedCli = signal(false);
  protected readonly copiedAdd = signal(false);

  protected readonly workbenchTheme = signal('neutral');
  protected readonly workbenchStyle = signal('vega');
  protected readonly activeTab = signal('workspace');

  protected readonly workspaceTitle = signal('acme-design-system');
  protected readonly coverageValue = signal<number[]>([75]);
  protected readonly signalFormsEnabled = signal(true);
  protected readonly nativePrimitivesEnabled = signal(true);
  protected readonly wcagChecked = signal(true);
  protected readonly rtlChecked = signal(true);
  protected readonly savedNotice = signal('');

  protected readonly isDark = computed(() => this.themeService.resolvedMode() === 'dark');
  protected readonly coveragePercent = computed(() => this.coverageValue()[0] ?? 75);

  protected readonly themeOptions: readonly ThemeSwatchOption[] = [
    { name: 'neutral', label: 'Neutral', swatch: 'oklch(0.205 0 0)' },
    { name: 'blue', label: 'Blue', swatch: 'oklch(0.546 0.245 262.881)' },
    { name: 'emerald', label: 'Emerald', swatch: 'oklch(0.596 0.145 163.225)' },
    { name: 'violet', label: 'Violet', swatch: 'oklch(0.541 0.281 293.009)' },
    { name: 'rose', label: 'Rose', swatch: 'oklch(0.586 0.233 12.199)' },
    { name: 'amber', label: 'Amber', swatch: 'oklch(0.666 0.179 58.318)' },
  ];

  protected readonly styleOptions = ['vega', 'nova', 'maia', 'lyra'] as const;

  protected readonly guideSections: readonly QuickGuideLink[] = [
    {
      title: 'Get Started',
      description:
        'Installation, theming, oklch tokens, style presets, cn() utilities, responsive signals, icons, and MCP server.',
      route: '/get-started/installation',
      count: '6 guides',
    },
    {
      title: 'Components',
      description: 'Foundations, form controls, overlays, navigation, and composite widgets.',
      route: '/components',
      count: '56 docs',
    },
    {
      title: 'Blocks',
      description: 'Full-page authentication, multi-variant sidebars, and analytics dashboards.',
      route: '/blocks',
      count: '27 blocks',
    },
    {
      title: 'Data Visualization',
      description: 'Theme-aware Apache ECharts wrappers for area, bar, line, pie, and radar.',
      route: '/data-visualization',
      count: '71 charts',
    },
    {
      title: 'AI Chat UI',
      description: 'Conversation bubbles, streaming markers, attachments, and message scrollers.',
      route: '/ai-chat-ui',
      count: '47 primitives',
    },
  ];

  protected readonly featuredComponents: readonly FeaturedComponentLink[] = [
    {
      name: 'Button',
      summary: 'CVA variants & native anchor/button host',
      route: '/components/button',
      stage: 'S1',
    },
    {
      name: 'Dialog',
      summary: 'Native <dialog> modal with backdrop & focus',
      route: '/components/dialog',
      stage: 'S3',
    },
    {
      name: 'Sidebar',
      summary: 'Collapsible app rail & mobile sheet',
      route: '/components/sidebar',
      stage: 'S4',
    },
    {
      name: 'Table',
      summary: 'Accessible semantic data table primitives',
      route: '/components/table',
      stage: 'S5',
    },
    {
      name: 'Chart',
      summary: 'Reactive ECharts theme integration',
      route: '/data-visualization/chart',
      stage: 'DV',
    },
    {
      name: 'Message',
      summary: 'AI conversation turn & citation layout',
      route: '/ai-chat-ui/message',
      stage: 'AI',
    },
  ];

  protected readonly pillars: readonly PillarItem[] = [
    {
      index: '01',
      title: 'Native HTML First',
      description:
        'Built on <dialog>, [popover], <details>, <select>, and <progress> before falling back to @angular/cdk.',
      route: '/components/dialog',
      routeLabel: 'Inspect Dialog',
    },
    {
      index: '02',
      title: 'Signals & Signal Forms',
      description:
        'Signal inputs, models, and computed host bindings paired with FormValueControl and ControlValueAccessor.',
      route: '/components/field',
      routeLabel: 'Explore Field & Form',
    },
    {
      index: '03',
      title: 'Tailwind v4 oklch Tokens',
      description:
        '24 Shadcn v4 color themes and 8 style presets with WCAG 2.2 AA contrast across light and dark modes.',
      route: '/components/button',
      routeLabel: 'See Token Variants',
    },
    {
      index: '04',
      title: 'CLI & MCP Registry',
      description:
        'Copy source components directly with @buddhilive/cli or inspect registry schemas via the built-in MCP server.',
      route: '/blocks',
      routeLabel: 'Browse Registry Blocks',
    },
  ];

  protected onWorkspaceTitleInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.workspaceTitle.set(target.value);
    this.savedNotice.set('');
  }

  protected saveWorkbench(): void {
    this.savedNotice.set(
      `Preset "${this.workspaceTitle() || 'acme-design-system'}" ready (${this.workbenchTheme()} / ${this.workbenchStyle()}).`,
    );
  }

  protected resetWorkbench(): void {
    this.workbenchTheme.set('neutral');
    this.workbenchStyle.set('vega');
    this.workspaceTitle.set('acme-design-system');
    this.coverageValue.set([75]);
    this.signalFormsEnabled.set(true);
    this.nativePrimitivesEnabled.set(true);
    this.wcagChecked.set(true);
    this.rtlChecked.set(true);
    this.savedNotice.set('');
  }

  protected async copyCliCommand(): Promise<void> {
    await this.copyText(this.cliInitCommand, this.copiedCli);
  }

  protected async copyAddCommand(): Promise<void> {
    await this.copyText(this.cliAddCommand, this.copiedAdd);
  }

  private async copyText(text: string, flag: ReturnType<typeof signal<boolean>>): Promise<void> {
    try {
      await globalThis.navigator?.clipboard?.writeText(text);
      flag.set(true);
      setTimeout(() => flag.set(false), 1800);
    } catch {
      flag.set(false);
    }
  }
}
