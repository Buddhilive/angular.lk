import { Component, computed, signal } from '@angular/core';
import {
  LucideChartColumn,
  LucideChevronLeft,
  LucideChevronRight,
  LucideCircleCheckBig,
  LucideCirclePlus,
  LucideCircleQuestionMark,
  LucideDatabase,
  LucideFileText,
  LucideFolder,
  LucideLayoutDashboard,
  LucideListChecks,
  LucideLoaderCircle,
  LucideSearch,
  LucideSettings,
  LucideTrendingDown,
  LucideTrendingUp,
  LucideUsers,
} from '@lucide/angular';
import {
  LkAvatar,
  LkAvatarFallback,
  LkAvatarImage,
  LkBadge,
  LkButton,
  LkCard,
  LkCardAction,
  LkCardContent,
  LkCardDescription,
  LkCardFooter,
  LkCardHeader,
  LkCardTitle,
  LkChartContainer,
  LkChartLegend,
  LkCheckbox,
  LkIcon,
  LkSeparator,
  LkSidebar,
  LkSidebarContent,
  LkSidebarFooter,
  LkSidebarGroup,
  LkSidebarGroupContent,
  LkSidebarGroupLabel,
  LkSidebarHeader,
  LkSidebarInset,
  LkSidebarMenu,
  LkSidebarMenuButton,
  LkSidebarMenuItem,
  LkSidebarProvider,
  LkSidebarTrigger,
  LkTable,
  LkTableBody,
  LkTableCaption,
  LkTableCell,
  LkTableHead,
  LkTableHeader,
  LkTableRow,
  LkTabs,
  LkTabsContent,
  LkTabsList,
  LkTabsTrigger,
  type ChartConfig,
  type EChartsCoreOption,
} from 'lk';
import { SIDEBAR_USER } from '../shared/sidebar-data';
import { DASHBOARD_CHART_DATA, DASHBOARD_ROWS } from './dashboard-01.data';

type TimeRange = '90d' | '30d' | '7d';

@Component({
  selector: 'app-dashboard-01',
  imports: [
    LkAvatar,
    LkAvatarFallback,
    LkAvatarImage,
    LkBadge,
    LkButton,
    LkCard,
    LkCardAction,
    LkCardContent,
    LkCardDescription,
    LkCardFooter,
    LkCardHeader,
    LkCardTitle,
    LkChartContainer,
    LkChartLegend,
    LkCheckbox,
    LkIcon,
    LkSeparator,
    LkSidebar,
    LkSidebarContent,
    LkSidebarFooter,
    LkSidebarGroup,
    LkSidebarGroupContent,
    LkSidebarGroupLabel,
    LkSidebarHeader,
    LkSidebarInset,
    LkSidebarMenu,
    LkSidebarMenuButton,
    LkSidebarMenuItem,
    LkSidebarProvider,
    LkSidebarTrigger,
    LkTable,
    LkTableBody,
    LkTableCaption,
    LkTableCell,
    LkTableHead,
    LkTableHeader,
    LkTableRow,
    LkTabs,
    LkTabsContent,
    LkTabsList,
    LkTabsTrigger,
  ],
  template: `
    <lk-sidebar-provider>
      <lk-sidebar variant="inset" collapsible="offcanvas">
        <lk-sidebar-header>
          <ul lkSidebarMenu>
            <li lkSidebarMenuItem>
              <a lkSidebarMenuButton href="#acme" (click)="$event.preventDefault()" class="data-[slot=sidebar-menu-button]:p-1.5!">
                <span class="flex size-5 items-center justify-center rounded-sm bg-primary text-xs font-bold text-primary-foreground">A</span>
                <span class="text-base font-semibold">Acme Inc.</span>
              </a>
            </li>
          </ul>
        </lk-sidebar-header>

        <lk-sidebar-content>
          <lk-sidebar-group>
            <lk-sidebar-group-content class="flex flex-col gap-2">
              <ul lkSidebarMenu>
                <li lkSidebarMenuItem>
                  <button
                    lkSidebarMenuButton
                    type="button"
                    class="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground"
                  >
                    <lk-icon [icon]="PlusCircleIcon" class="size-4" />
                    <span>Quick Create</span>
                  </button>
                </li>
              </ul>
              <ul lkSidebarMenu>
                @for (item of navMain; track item.title) {
                  <li lkSidebarMenuItem>
                    <a lkSidebarMenuButton [href]="item.url" [isActive]="item.title === 'Dashboard'" (click)="$event.preventDefault()">
                      <lk-icon [icon]="item.icon" class="size-4" />
                      <span>{{ item.title }}</span>
                    </a>
                  </li>
                }
              </ul>
            </lk-sidebar-group-content>
          </lk-sidebar-group>

          <lk-sidebar-group>
            <lk-sidebar-group-label>Documents</lk-sidebar-group-label>
            <ul lkSidebarMenu>
              @for (doc of documents; track doc.name) {
                <li lkSidebarMenuItem>
                  <a lkSidebarMenuButton [href]="doc.url" (click)="$event.preventDefault()">
                    <lk-icon [icon]="doc.icon" class="size-4" />
                    <span>{{ doc.name }}</span>
                  </a>
                </li>
              }
            </ul>
          </lk-sidebar-group>

          <lk-sidebar-group class="mt-auto">
            <lk-sidebar-group-content>
              <ul lkSidebarMenu>
                @for (item of navSecondary; track item.title) {
                  <li lkSidebarMenuItem>
                    <a lkSidebarMenuButton [href]="item.url" (click)="$event.preventDefault()">
                      <lk-icon [icon]="item.icon" class="size-4" />
                      <span>{{ item.title }}</span>
                    </a>
                  </li>
                }
              </ul>
            </lk-sidebar-group-content>
          </lk-sidebar-group>
        </lk-sidebar-content>

        <lk-sidebar-footer>
          <ul lkSidebarMenu>
            <li lkSidebarMenuItem>
              <a lkSidebarMenuButton size="lg" href="#account" (click)="$event.preventDefault()">
                <lk-avatar class="size-8 rounded-lg">
                  <img lkAvatarImage [src]="user.avatar" [alt]="user.name" />
                  <lk-avatar-fallback class="rounded-lg">CN</lk-avatar-fallback>
                </lk-avatar>
                <div class="grid flex-1 text-left text-sm leading-tight">
                  <span class="truncate font-medium">{{ user.name }}</span>
                  <span class="truncate text-xs text-muted-foreground">{{ user.email }}</span>
                </div>
              </a>
            </li>
          </ul>
        </lk-sidebar-footer>
      </lk-sidebar>

      <main lkSidebarInset>
        <header class="flex h-12 shrink-0 items-center gap-2 border-b px-4 lg:px-6">
          <lk-sidebar-trigger class="-ml-1" />
          <lk-separator orientation="vertical" class="mx-2 h-4" />
          <h1 class="text-base font-medium">Documents</h1>
          <div class="ml-auto flex items-center gap-2">
            <a lkButton variant="ghost" size="sm" href="https://github.com" target="_blank" rel="noopener noreferrer" class="hidden sm:inline-flex">
              GitHub
            </a>
          </div>
        </header>

        <div class="flex flex-1 flex-col gap-4 py-4 md:gap-6 md:py-6">
          <!-- KPI Section Cards -->
          <section aria-label="Key metrics" class="grid grid-cols-1 gap-4 px-4 lg:px-6 sm:grid-cols-2 xl:grid-cols-4">
            @for (card of metricCards; track card.title) {
              <lk-card>
                <lk-card-header>
                  <lk-card-description>{{ card.title }}</lk-card-description>
                  <lk-card-title class="text-2xl font-semibold tabular-nums">
                    {{ card.value }}
                  </lk-card-title>
                  <lk-card-action>
                    <lk-badge variant="outline" class="gap-1">
                      <lk-icon [icon]="card.trendUp ? TrendUpIcon : TrendDownIcon" class="size-3" />
                      {{ card.delta }}
                    </lk-badge>
                  </lk-card-action>
                </lk-card-header>
                <lk-card-footer class="flex-col items-start gap-1 text-sm">
                  <div class="flex items-center gap-2 font-medium">
                    {{ card.headline }}
                    <lk-icon [icon]="card.trendUp ? TrendUpIcon : TrendDownIcon" class="size-4" />
                  </div>
                  <div class="text-muted-foreground">{{ card.subtext }}</div>
                </lk-card-footer>
              </lk-card>
            }
          </section>

          <!-- Interactive Area Chart -->
          <section aria-label="Visitor analytics" class="px-4 lg:px-6">
            <lk-card>
              <lk-card-header>
                <lk-card-title>Total Visitors</lk-card-title>
                <lk-card-description>Total for the {{ rangeLabel() }}</lk-card-description>
                <lk-card-action>
                  <div class="flex items-center gap-1 rounded-md border border-border p-0.5" role="group" aria-label="Chart time range">
                    <button
                      lkButton
                      type="button"
                      size="sm"
                      [variant]="timeRange() === '90d' ? 'secondary' : 'ghost'"
                      [attr.aria-pressed]="timeRange() === '90d'"
                      (click)="setTimeRange('90d')"
                    >
                      Last 3 months
                    </button>
                    <button
                      lkButton
                      type="button"
                      size="sm"
                      [variant]="timeRange() === '30d' ? 'secondary' : 'ghost'"
                      [attr.aria-pressed]="timeRange() === '30d'"
                      (click)="setTimeRange('30d')"
                    >
                      Last 30 days
                    </button>
                    <button
                      lkButton
                      type="button"
                      size="sm"
                      [variant]="timeRange() === '7d' ? 'secondary' : 'ghost'"
                      [attr.aria-pressed]="timeRange() === '7d'"
                      (click)="setTimeRange('7d')"
                    >
                      Last 7 days
                    </button>
                  </div>
                </lk-card-action>
              </lk-card-header>
              <lk-card-content>
                <p role="status" aria-live="polite" class="sr-only">
                  Showing visitor chart for the {{ rangeLabel() }} ({{ filteredChartData().length }} data points).
                </p>
                <lk-chart-container
                  [config]="chartConfig"
                  [option]="chartOption()"
                  ariaLabel="Total visitors area chart"
                  class="h-[260px] w-full"
                >
                  <lk-chart-legend />
                </lk-chart-container>
                <details class="mt-4 rounded-md border border-border px-3 py-2 text-sm">
                  <summary class="cursor-pointer font-medium text-foreground">
                    View visitor data as a table
                  </summary>
                  <div class="mt-2 overflow-x-auto">
                    <table class="w-full text-left text-xs">
                      <caption class="sr-only">Visitor counts by date for desktop and mobile</caption>
                      <thead>
                        <tr class="border-b border-border text-muted-foreground">
                          <th scope="col" class="py-1.5 pr-4">Date</th>
                          <th scope="col" class="py-1.5 pr-4">Desktop</th>
                          <th scope="col" class="py-1.5">Mobile</th>
                        </tr>
                      </thead>
                      <tbody>
                        @for (pt of filteredChartData(); track pt.date) {
                          <tr class="border-b border-border/50 last:border-b-0">
                            <td class="py-1.5 pr-4">{{ pt.date }}</td>
                            <td class="py-1.5 pr-4 tabular-nums">{{ pt.desktop }}</td>
                            <td class="py-1.5 tabular-nums">{{ pt.mobile }}</td>
                          </tr>
                        }
                      </tbody>
                    </table>
                  </div>
                </details>
              </lk-card-content>
            </lk-card>
          </section>

          <!-- Documents Data Table -->
          <section aria-label="Document sections" class="px-4 lg:px-6">
            <lk-tabs [(value)]="activeTab" class="w-full flex-col gap-4">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <lk-tabs-list>
                  <button lkTabsTrigger value="outline" type="button">Outline</button>
                  <button lkTabsTrigger value="past-performance" type="button">Past Performance</button>
                  <button lkTabsTrigger value="key-personnel" type="button">Key Personnel</button>
                  <button lkTabsTrigger value="focus-documents" type="button">Focus Documents</button>
                </lk-tabs-list>
                <span class="text-xs text-muted-foreground">
                  {{ selectedIds().length }} of {{ rows.length }} selected
                </span>
              </div>

              <lk-tabs-content value="outline" class="mt-2">
                <div class="overflow-hidden rounded-lg border border-border">
                  <lk-table>
                    <caption lkTableCaption class="sr-only">Document outline sections</caption>
                    <thead lkTableHeader class="bg-muted">
                      <tr lkTableRow>
                        <th lkTableHead scope="col" class="w-10">
                          <lk-checkbox
                            aria-label="Select all rows"
                            [checked]="allSelected()"
                            (checkedChange)="toggleAll($event)"
                          />
                        </th>
                        <th lkTableHead scope="col">Header</th>
                        <th lkTableHead scope="col">Section Type</th>
                        <th lkTableHead scope="col">Status</th>
                        <th lkTableHead scope="col" class="text-right">Target</th>
                        <th lkTableHead scope="col" class="text-right">Limit</th>
                        <th lkTableHead scope="col">Reviewer</th>
                      </tr>
                    </thead>
                    <tbody lkTableBody>
                      @for (row of pagedRows(); track row.id) {
                        <tr lkTableRow [attr.data-state]="isRowSelected(row.id) ? 'selected' : null">
                          <td lkTableCell>
                            <lk-checkbox
                              [aria-label]="'Select ' + row.header"
                              [checked]="isRowSelected(row.id)"
                              (checkedChange)="toggleRow(row.id, $event)"
                            />
                          </td>
                          <td lkTableCell class="font-medium">{{ row.header }}</td>
                          <td lkTableCell>
                            <lk-badge variant="outline" class="text-muted-foreground">{{ row.type }}</lk-badge>
                          </td>
                          <td lkTableCell>
                            <lk-badge variant="outline" class="gap-1 text-muted-foreground">
                              <lk-icon
                                [icon]="row.status === 'Done' ? CheckIcon : LoaderIcon"
                                class="size-3.5"
                              />
                              {{ row.status }}
                            </lk-badge>
                          </td>
                          <td lkTableCell class="text-right tabular-nums">{{ row.target }}</td>
                          <td lkTableCell class="text-right tabular-nums">{{ row.limit }}</td>
                          <td lkTableCell>{{ row.reviewer }}</td>
                        </tr>
                      }
                    </tbody>
                  </lk-table>
                </div>
                <div class="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                  <span>Page {{ page() + 1 }} of {{ totalPages() }}</span>
                  <div class="flex items-center gap-2">
                    <button
                      lkButton
                      variant="outline"
                      size="icon-sm"
                      type="button"
                      aria-label="Previous page"
                      [disabled]="page() === 0"
                      (click)="page.set(page() - 1)"
                    >
                      <lk-icon [icon]="ChevronLeftIcon" class="size-4" />
                    </button>
                    <button
                      lkButton
                      variant="outline"
                      size="icon-sm"
                      type="button"
                      aria-label="Next page"
                      [disabled]="page() >= totalPages() - 1"
                      (click)="page.set(page() + 1)"
                    >
                      <lk-icon [icon]="ChevronRightIcon" class="size-4" />
                    </button>
                  </div>
                </div>
              </lk-tabs-content>

              <lk-tabs-content value="past-performance" class="mt-2">
                <div class="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                  Past performance metrics view.
                </div>
              </lk-tabs-content>
              <lk-tabs-content value="key-personnel" class="mt-2">
                <div class="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                  Key personnel directory view.
                </div>
              </lk-tabs-content>
              <lk-tabs-content value="focus-documents" class="mt-2">
                <div class="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                  Focus documents archive view.
                </div>
              </lk-tabs-content>
            </lk-tabs>
          </section>
        </div>
      </main>
    </lk-sidebar-provider>
  `,
})
export class Dashboard01Component {
  protected readonly PlusCircleIcon = LucideCirclePlus;
  protected readonly TrendUpIcon = LucideTrendingUp;
  protected readonly TrendDownIcon = LucideTrendingDown;
  protected readonly CheckIcon = LucideCircleCheckBig;
  protected readonly LoaderIcon = LucideLoaderCircle;
  protected readonly ChevronLeftIcon = LucideChevronLeft;
  protected readonly ChevronRightIcon = LucideChevronRight;

  protected readonly user = SIDEBAR_USER;
  protected readonly rows = DASHBOARD_ROWS;
  protected readonly activeTab = signal('outline');
  protected readonly timeRange = signal<TimeRange>('90d');
  protected readonly selectedIds = signal<number[]>([]);
  protected readonly page = signal(0);
  private readonly pageSize = 5;

  protected readonly navMain = [
    { title: 'Dashboard', url: '#dashboard', icon: LucideLayoutDashboard },
    { title: 'Lifecycle', url: '#lifecycle', icon: LucideListChecks },
    { title: 'Analytics', url: '#analytics', icon: LucideChartColumn },
    { title: 'Projects', url: '#projects', icon: LucideFolder },
    { title: 'Team', url: '#team', icon: LucideUsers },
  ];

  protected readonly documents = [
    { name: 'Data Library', url: '#data-library', icon: LucideDatabase },
    { name: 'Reports', url: '#reports', icon: LucideFileText },
  ];

  protected readonly navSecondary = [
    { title: 'Settings', url: '#settings', icon: LucideSettings },
    { title: 'Get Help', url: '#help', icon: LucideCircleQuestionMark },
    { title: 'Search', url: '#search', icon: LucideSearch },
  ];

  protected readonly metricCards = [
    { title: 'Total Revenue', value: '$1,250.00', delta: '+12.5%', trendUp: true, headline: 'Trending up this month', subtext: 'Visitors for the last 6 months' },
    { title: 'New Customers', value: '1,234', delta: '-20%', trendUp: false, headline: 'Down 20% this period', subtext: 'Acquisition needs attention' },
    { title: 'Active Accounts', value: '45,678', delta: '+12.5%', trendUp: true, headline: 'Strong user retention', subtext: 'Engagement exceed targets' },
    { title: 'Growth Rate', value: '4.5%', delta: '+4.5%', trendUp: true, headline: 'Steady performance increase', subtext: 'Meets growth projections' },
  ];

  protected readonly chartConfig: ChartConfig = {
    desktop: { label: 'Desktop', color: 'var(--chart-1)' },
    mobile: { label: 'Mobile', color: 'var(--chart-2)' },
  };

  protected readonly rangeLabel = computed(() => {
    const r = this.timeRange();
    if (r === '7d') return 'last 7 days';
    if (r === '30d') return 'last 30 days';
    return 'last 3 months';
  });

  protected readonly filteredChartData = computed(() => {
    const r = this.timeRange();
    if (r === '7d') return DASHBOARD_CHART_DATA.slice(-4);
    if (r === '30d') return DASHBOARD_CHART_DATA.slice(-8);
    return DASHBOARD_CHART_DATA;
  });

  protected readonly chartOption = computed<EChartsCoreOption>(() => {
    const data = this.filteredChartData();
    return {
      tooltip: { trigger: 'axis' },
      grid: { left: 12, right: 12, top: 16, bottom: 24, containLabel: true },
      xAxis: { type: 'category', boundaryGap: false, data: data.map((d) => d.date) },
      yAxis: { type: 'value' },
      series: [
        {
          name: 'Desktop',
          type: 'line',
          smooth: true,
          stack: 'total',
          areaStyle: { opacity: 0.35 },
          data: data.map((d) => d.desktop),
        },
        {
          name: 'Mobile',
          type: 'line',
          smooth: true,
          stack: 'total',
          areaStyle: { opacity: 0.25 },
          data: data.map((d) => d.mobile),
        },
      ],
    };
  });

  protected readonly totalPages = computed(() => Math.ceil(this.rows.length / this.pageSize));
  protected readonly pagedRows = computed(() => {
    const start = this.page() * this.pageSize;
    return this.rows.slice(start, start + this.pageSize);
  });

  protected readonly allSelected = computed(
    () => this.selectedIds().length === this.rows.length,
  );

  protected setTimeRange(range: TimeRange): void {
    this.timeRange.set(range);
  }

  protected isRowSelected(id: number): boolean {
    return this.selectedIds().includes(id);
  }

  protected toggleRow(id: number, checked: boolean): void {
    this.selectedIds.update((ids) =>
      checked ? (ids.includes(id) ? ids : [...ids, id]) : ids.filter((x) => x !== id),
    );
  }

  protected toggleAll(checked: boolean): void {
    this.selectedIds.set(checked ? this.rows.map((r) => r.id) : []);
  }
}
