import {
  NgDocRootComponent,
  NgDocNavbarComponent,
  NgDocSidebarComponent,
  NgDocThemeToggleComponent,
} from '@ng-doc/app';
import { NgDocButtonIconComponent, NgDocTooltipDirective } from '@ng-doc/ui-kit';
import { Component, inject, signal } from '@angular/core';
import {
  ActivatedRoute,
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { filter } from 'rxjs';

@Component({
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    NgDocRootComponent,
    NgDocNavbarComponent,
    NgDocSidebarComponent,
    NgDocThemeToggleComponent,
    NgDocButtonIconComponent,
    NgDocTooltipDirective,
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
  protected readonly isLanding = signal(false);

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

    while (route) {
      if (route.snapshot.data['fullscreen']) {
        fullscreen = true;
      }
      if (route.snapshot.data['landing']) {
        landing = true;
      }
      route = route.firstChild;
    }

    const cleanPath = this.router.url.split('?')[0].split('#')[0];
    if (cleanPath === '/' || cleanPath === '') {
      landing = true;
    }

    this.isFullscreen.set(fullscreen);
    this.isLanding.set(landing);
  }
}
