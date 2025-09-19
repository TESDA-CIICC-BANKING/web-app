import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '',
    pathMatch: 'full',
  },
  {
    path: '',
    loadComponent: () => import('./components/index/index.component').then((m) => m.IndexComponent),
  },
  {
    path: 'register',
    loadComponent: () => import('./components/register/register.component').then((m) => m.RegisterComponent),
  },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login.component').then((m) => m.LoginComponent),
  },
  {
    // path: 'signin',
    path: '',
    loadComponent: () => import('./layouts/main/main.component').then((m) => m.MainComponent),
    // canActivate: [authGuard, activeStatusGuard],
    children: [
      {
        path: 'registrations',
        loadComponent: () =>
          import('./components/registrations/registrations.component').then(
            (m) => m.RegistrationsComponent
          ),
        // canActivate: [authGuard],
      },
      {
        path: 'registrations/view',
        loadComponent: () =>
          import('./components/registrations-view/registrations-view.component').then(
            (m) => m.RegistrationsViewComponent
          ),
        // canActivate: [authGuard],
      },
      {
        path: 'accounts',
        loadComponent: () =>
          import('./components/accounts/accounts.component').then(
            (m) => m.AccountsComponent
          ),
        // canActivate: [authGuard],
      },
      {
        path: 'account/view',
        loadComponent: () =>
          import('./components/account-view/account-view.component').then(
            (m) => m.AccountViewComponent
          ),
        // canActivate: [authGuard],
      },
      {
        path: 'reports',
        loadComponent: () =>
          import('./components/reports/reports.component').then(
            (m) => m.ReportsComponent
          ),
        // canActivate: [authGuard],
      },
      {
        path: 'loans',
        loadComponent: () =>
          import('./components/loan-requests/loan-requests.component').then(
            (m) => m.LoanRequestsComponent
          ),
        // canActivate: [authGuard],
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./components/profile/profile.component').then(
            (m) => m.ProfileComponent
          ),
        // canActivate: [authGuard],
      },
    ],
  },
  {
    path: '**',
    loadComponent: () =>
      import('./components/error-not-found/error-not-found.component').then(
        (m) => m.ErrorNotFoundComponent
      ),
  },
];
