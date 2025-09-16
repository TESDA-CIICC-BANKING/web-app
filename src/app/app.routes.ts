import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'signin',
    pathMatch: 'full',
  },
  {
    path: '',
    loadComponent: () => import('./layouts/main/main.component').then((m) => m.MainComponent),
    // canActivate: [authGuard, activeStatusGuard],
    children: [
      {
        path: 'signin',
        loadComponent: () =>
          import('./components/index/index.component').then((m) => m.IndexComponent),
        // canActivate: [authGuard],
      },
    ],
  },
];
