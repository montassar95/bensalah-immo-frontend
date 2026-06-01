import { Routes } from '@angular/router';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/public/home/home')
        .then(m => m.Home)
  },
  {
    path: 'biens',
    loadComponent: () =>
      import('./features/public/biens/biens')
        .then(m => m.Biens )
  },
  {
    path: 'biens/:id',
    loadComponent: () =>
      import('./features/public/bien-detail/bien-detail')
        .then(m => m.BienDetail )
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./features/public/contact/contact')
        .then(m => m.Contact )
  },
  {
  path: 'favoris',
  loadComponent: () =>
    import('./features/public/favoris/favoris')
      .then(m => m.FavorisComponent)
},
  {
    path: 'admin/login',
    loadComponent: () =>
      import('./features/admin/login/login')
        .then(m => m.Login)
  },
  {
    path: 'admin',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/admin/layout/admin-layout/admin-layout')
        .then(m => m.AdminLayout),
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/admin/dashboard/dashboard')
            .then(m => m.Dashboard)
      },
      {
        path: 'biens',
        loadComponent: () =>
          import('./features/admin/biens/biens-admin/biens-admin')
            .then(m => m.BiensAdmin)
      },
      {
        path: 'reservations',
        loadComponent: () =>
          import('./features/admin/reservations/reservations')
            .then(m => m.Reservations)
      },
      {
        path: 'messages',
        loadComponent: () =>
          import('./features/admin/messages/messages')
            .then(m => m.Messages)
      },
      {
  path: 'stats',
  loadComponent: () =>
    import('./features/admin/stats/stats.component')
      .then(m => m.StatsComponent)
}
    ]
  },
 {
  path: '**',
  loadComponent: () =>
    import('./features/public/not-found/not-found')
      .then(m => m.NotFoundComponent)
}
];