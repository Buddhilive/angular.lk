import { Component } from '@angular/core';
import {
  LkNavigationMenu,
  LkNavigationMenuContent,
  LkNavigationMenuItem,
  LkNavigationMenuLink,
  LkNavigationMenuList,
  LkNavigationMenuTrigger,
} from 'lk';

@Component({
  selector: 'app-navigation-menu-demo',
  imports: [
    LkNavigationMenu,
    LkNavigationMenuList,
    LkNavigationMenuItem,
    LkNavigationMenuTrigger,
    LkNavigationMenuContent,
    LkNavigationMenuLink,
  ],
  template: `
    <lk-navigation-menu>
      <ul lkNavigationMenuList>
        <li lkNavigationMenuItem value="getting-started">
          <button lkNavigationMenuTrigger>Getting Started</button>
          <ng-template>
            <div lkNavigationMenuContent class="grid w-[360px] gap-2 p-4">
              <a lkNavigationMenuLink href="/installation" [active]="true">
                <div class="font-medium">Installation</div>
                <p class="text-muted-foreground text-xs">
                  How to install dependencies and structure your Angular app.
                </p>
              </a>
              <a lkNavigationMenuLink href="/components/button">
                <div class="font-medium">Components</div>
                <p class="text-muted-foreground text-xs">
                  Explore native-first Angular 22 primitives.
                </p>
              </a>
            </div>
          </ng-template>
        </li>
        <li lkNavigationMenuItem>
          <a lkNavigationMenuLink href="/components/accordion" class="px-4 py-2 font-medium">
            Docs
          </a>
        </li>
      </ul>
    </lk-navigation-menu>
  `,
})
export class NavigationMenuDemoComponent {}
