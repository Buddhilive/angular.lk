import { Component, inject, type Provider } from '@angular/core';
import { NgDocSidebarComponent } from '@ng-doc/app';
import { NG_DOC_CONTEXT } from '@ng-doc/app/tokens';

function provideScopedNgDocContext(allowedRoutes: readonly string[]): Provider[] {
  return [
    {
      provide: NG_DOC_CONTEXT,
      useFactory: () => {
        const rootContext = inject(NG_DOC_CONTEXT, { skipSelf: true });
        return {
          ...rootContext,
          navigation: rootContext.navigation.filter(
            (item) => item.route !== undefined && allowedRoutes.includes(item.route),
          ),
        };
      },
    },
  ];
}

@Component({
  selector: 'app-guides-sidebar',
  imports: [NgDocSidebarComponent],
  providers: [provideScopedNgDocContext(['/get-started', '/components', '/data-visualization'])],
  template: `<ng-doc-sidebar />`,
})
export class GuidesSidebarComponent {}

@Component({
  selector: 'app-ai-elements-sidebar',
  imports: [NgDocSidebarComponent],
  providers: [provideScopedNgDocContext(['/ai-chat-ui'])],
  template: `<ng-doc-sidebar />`,
})
export class AiElementsSidebarComponent {}

@Component({
  selector: 'app-blocks-sidebar',
  imports: [NgDocSidebarComponent],
  providers: [provideScopedNgDocContext(['/blocks'])],
  template: `<ng-doc-sidebar />`,
})
export class BlocksSidebarComponent {}
