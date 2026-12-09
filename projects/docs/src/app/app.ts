import {
  NgDocRootComponent,
  NgDocNavbarComponent,
  NgDocThemeToggleComponent,
} from '@ng-doc/app';
import { NgDocButtonIconComponent, NgDocTooltipDirective } from '@ng-doc/ui-kit';
import { Component, computed, inject, signal } from '@angular/core';
import {
  ActivatedRoute,
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { filter } from 'rxjs';
import {
  AiElementsSidebarComponent,
  BlocksSidebarComponent,
  GuidesSidebarComponent,
} from './docs-sidebar.components';

export type DocsSection = 'landing' | 'guides' | 'ai-elements' | 'blocks' | 'examples';

@Component({
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    NgDocRootComponent,
    NgDocNavbarComponent,
    NgDocThemeToggleComponent,
    NgDocButtonIconComponent,
    NgDocTooltipDirective,
    GuidesSidebarComponent,
    AiElementsSidebarComponent,
    BlocksSidebarComponent,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);

  protected readonly title = signal('angular.lk');
  protected readonly isFullscreen = signal(false);
  protected readonly activeSection = signal<DocsSection>('landing');
  protected readonly showSidebar = computed(
    () => this.activeSection() !== 'landing' && this.activeSection() !== 'examples',
  );
  protected readonly noWidthLimit = computed(
    () => this.activeSection() === 'landing' || this.activeSection() === 'examples',
  );

  constructor() {
    this.syncRouteFlags();
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.syncRouteFlags());
  }

  private syncRouteFlags(): void {
    let route: ActivatedRoute | null = this.activatedRoute;
    let fullscreen = false;
    let landing = false;
    let examples = false;

    while (route) {
      if (route.snapshot.data['fullscreen']) {
        fullscreen = true;
      }
      if (route.snapshot.data['landing']) {
        landing = true;
      }
      if (route.snapshot.data['examples']) {
        examples = true;
      }
      route = route.firstChild;
    }

    const cleanPath = this.router.url.split('?')[0].split('#')[0];
    let section: DocsSection = 'guides';
    if (landing || cleanPath === '/' || cleanPath === '') {
      section = 'landing';
    } else if (examples || cleanPath.startsWith('/examples')) {
      section = 'examples';
    } else if (cleanPath.startsWith('/ai-chat-ui')) {
      section = 'ai-elements';
    } else if (cleanPath.startsWith('/blocks')) {
      section = 'blocks';
    }

    this.isFullscreen.set(fullscreen);
    this.activeSection.set(section);
  }
}
