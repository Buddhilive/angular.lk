import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    data: { landing: true },
    loadComponent: () => import('./home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'guides',
    pathMatch: 'full',
    redirectTo: 'get-started/installation',
  },
  {
    path: 'get-started',
    pathMatch: 'full',
    redirectTo: 'get-started/installation',
  },
  {
    path: 'examples',
    data: { examples: true },
    loadComponent: () =>
      import('./examples/examples-shell.component').then((m) => m.ExamplesShellComponent),
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'chat-ui',
      },
      {
        path: 'chat-ui',
        loadComponent: () =>
          import('./examples/chat-ui/chat-ui.component').then((m) => m.ChatUiComponent),
      },
    ],
  },
  {
    path: 'blocks/preview',
    data: { fullscreen: true },
    children: [
      { path: 'login-01', loadComponent: () => import('./docs/blocks/login-01/login-01.component').then((m) => m.Login01Component) },
      { path: 'login-02', loadComponent: () => import('./docs/blocks/login-02/login-02.component').then((m) => m.Login02Component) },
      { path: 'login-03', loadComponent: () => import('./docs/blocks/login-03/login-03.component').then((m) => m.Login03Component) },
      { path: 'login-04', loadComponent: () => import('./docs/blocks/login-04/login-04.component').then((m) => m.Login04Component) },
      { path: 'login-05', loadComponent: () => import('./docs/blocks/login-05/login-05.component').then((m) => m.Login05Component) },
      { path: 'signup-01', loadComponent: () => import('./docs/blocks/signup-01/signup-01.component').then((m) => m.Signup01Component) },
      { path: 'signup-02', loadComponent: () => import('./docs/blocks/signup-02/signup-02.component').then((m) => m.Signup02Component) },
      { path: 'signup-03', loadComponent: () => import('./docs/blocks/signup-03/signup-03.component').then((m) => m.Signup03Component) },
      { path: 'signup-04', loadComponent: () => import('./docs/blocks/signup-04/signup-04.component').then((m) => m.Signup04Component) },
      { path: 'signup-05', loadComponent: () => import('./docs/blocks/signup-05/signup-05.component').then((m) => m.Signup05Component) },
      { path: 'sidebar-01', loadComponent: () => import('./docs/blocks/sidebar-01/sidebar-01.component').then((m) => m.Sidebar01Component) },
      { path: 'sidebar-02', loadComponent: () => import('./docs/blocks/sidebar-02/sidebar-02.component').then((m) => m.Sidebar02Component) },
      { path: 'sidebar-03', loadComponent: () => import('./docs/blocks/sidebar-03/sidebar-03.component').then((m) => m.Sidebar03Component) },
      { path: 'sidebar-04', loadComponent: () => import('./docs/blocks/sidebar-04/sidebar-04.component').then((m) => m.Sidebar04Component) },
      { path: 'sidebar-05', loadComponent: () => import('./docs/blocks/sidebar-05/sidebar-05.component').then((m) => m.Sidebar05Component) },
      { path: 'sidebar-06', loadComponent: () => import('./docs/blocks/sidebar-06/sidebar-06.component').then((m) => m.Sidebar06Component) },
      { path: 'sidebar-07', loadComponent: () => import('./docs/blocks/sidebar-07/sidebar-07.component').then((m) => m.Sidebar07Component) },
      { path: 'sidebar-08', loadComponent: () => import('./docs/blocks/sidebar-08/sidebar-08.component').then((m) => m.Sidebar08Component) },
      { path: 'sidebar-09', loadComponent: () => import('./docs/blocks/sidebar-09/sidebar-09.component').then((m) => m.Sidebar09Component) },
      { path: 'sidebar-10', loadComponent: () => import('./docs/blocks/sidebar-10/sidebar-10.component').then((m) => m.Sidebar10Component) },
      { path: 'sidebar-11', loadComponent: () => import('./docs/blocks/sidebar-11/sidebar-11.component').then((m) => m.Sidebar11Component) },
      { path: 'sidebar-12', loadComponent: () => import('./docs/blocks/sidebar-12/sidebar-12.component').then((m) => m.Sidebar12Component) },
      { path: 'sidebar-13', loadComponent: () => import('./docs/blocks/sidebar-13/sidebar-13.component').then((m) => m.Sidebar13Component) },
      { path: 'sidebar-14', loadComponent: () => import('./docs/blocks/sidebar-14/sidebar-14.component').then((m) => m.Sidebar14Component) },
      { path: 'sidebar-15', loadComponent: () => import('./docs/blocks/sidebar-15/sidebar-15.component').then((m) => m.Sidebar15Component) },
      { path: 'sidebar-16', loadComponent: () => import('./docs/blocks/sidebar-16/sidebar-16.component').then((m) => m.Sidebar16Component) },
      { path: 'dashboard-01', loadComponent: () => import('./docs/blocks/dashboard-01/dashboard-01.component').then((m) => m.Dashboard01Component) },
    ],
  },
];
