import { Component, signal } from '@angular/core';
import {
  LkBreadcrumb,
  LkBreadcrumbEllipsis,
  LkBreadcrumbItem,
  LkBreadcrumbLink,
  LkBreadcrumbList,
  LkBreadcrumbPage,
  LkBreadcrumbSeparator,
  LkButton,
  LkDrawer,
  LkDrawerClose,
  LkDrawerContent,
  LkDrawerDescription,
  LkDrawerFooter,
  LkDrawerHeader,
  LkDrawerTitle,
  LkDrawerTrigger,
  LkDropdownMenuContent,
  LkDropdownMenuItem,
  LkDropdownMenuTrigger,
  injectIsMobile,
} from 'lk';

interface BreadcrumbEntry {
  href?: string;
  label: string;
}

const ITEMS: BreadcrumbEntry[] = [
  { href: '#', label: 'Home' },
  { href: '#', label: 'Documentation' },
  { href: '#', label: 'Build Your Application' },
  { href: '#', label: 'Data Fetching' },
  { label: 'Caching and Revalidating' },
];

const ITEMS_TO_DISPLAY = 3;

@Component({
  selector: 'app-breadcrumb-responsive',
  imports: [
    LkBreadcrumb,
    LkBreadcrumbList,
    LkBreadcrumbItem,
    LkBreadcrumbLink,
    LkBreadcrumbPage,
    LkBreadcrumbSeparator,
    LkBreadcrumbEllipsis,
    LkButton,
    LkDropdownMenuTrigger,
    LkDropdownMenuContent,
    LkDropdownMenuItem,
    LkDrawer,
    LkDrawerTrigger,
    LkDrawerContent,
    LkDrawerHeader,
    LkDrawerTitle,
    LkDrawerDescription,
    LkDrawerFooter,
    LkDrawerClose,
  ],
  template: `
    <lk-breadcrumb>
      <ol lkBreadcrumbList>
        <li lkBreadcrumbItem>
          <a lkBreadcrumbLink [href]="firstItem.href ?? '/'">{{ firstItem.label }}</a>
        </li>
        <li lkBreadcrumbSeparator></li>
        @if (items.length > itemsToDisplay) {
          <li lkBreadcrumbItem>
            @if (!isMobile()) {
              <button
                type="button"
                [lkDropdownMenuTrigger]="menu"
                class="flex items-center gap-1"
                aria-label="Toggle menu"
              >
                <span lkBreadcrumbEllipsis class="size-4"></span>
              </button>
              <ng-template #menu>
                <lk-dropdown-menu-content>
                  @for (item of collapsedItems; track item.label) {
                    <a lkDropdownMenuItem [href]="item.href ?? '#'">{{ item.label }}</a>
                  }
                </lk-dropdown-menu-content>
              </ng-template>
            } @else {
              <lk-drawer [(open)]="open" direction="bottom">
                <button type="button" lkDrawerTrigger aria-label="Toggle Menu">
                  <span lkBreadcrumbEllipsis class="size-4"></span>
                </button>
                <lk-drawer-content>
                  <lk-drawer-header class="text-left">
                    <lk-drawer-title>Navigate to</lk-drawer-title>
                    <lk-drawer-description>
                      Select a page to navigate to.
                    </lk-drawer-description>
                  </lk-drawer-header>
                  <div class="grid gap-1 px-4">
                    @for (item of collapsedItems; track item.label) {
                      <a [href]="item.href ?? '#'" class="py-1 text-sm">
                        {{ item.label }}
                      </a>
                    }
                  </div>
                  <lk-drawer-footer class="pt-4">
                    <button lkButton variant="outline" type="button" lkDrawerClose>Close</button>
                  </lk-drawer-footer>
                </lk-drawer-content>
              </lk-drawer>
            }
          </li>
          <li lkBreadcrumbSeparator></li>
        }
        @for (item of tailItems; track item.label) {
          <li lkBreadcrumbItem>
            @if (item.href) {
              <a lkBreadcrumbLink [href]="item.href" class="max-w-20 truncate md:max-w-none">
                {{ item.label }}
              </a>
            } @else {
              <span lkBreadcrumbPage class="max-w-20 truncate md:max-w-none">
                {{ item.label }}
              </span>
            }
          </li>
          @if (item.href) {
            <li lkBreadcrumbSeparator></li>
          }
        }
      </ol>
    </lk-breadcrumb>
  `,
})
export class BreadcrumbResponsiveComponent {
  protected readonly isMobile = injectIsMobile();
  protected readonly open = signal(false);
  protected readonly items = ITEMS;
  protected readonly itemsToDisplay = ITEMS_TO_DISPLAY;
  protected readonly firstItem = ITEMS[0];
  protected readonly collapsedItems = ITEMS.slice(1, -2);
  protected readonly tailItems = ITEMS.slice(-ITEMS_TO_DISPLAY + 1);
}
