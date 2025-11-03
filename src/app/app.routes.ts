import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full',
  },
  {
    path: 'inicio',
    loadComponent: () =>
      import('./pages/inicio/inicio.page').then((m) => m.InicioPage),
    children: [
      {
        path: '',
        redirectTo: 'equipo',
        pathMatch: 'full',
      },
      {
        path: 'equipo',
        loadComponent: () =>
          import('./pages/equipo/equipo.page').then((m) => m.EquipoPage),
      },
      {
        path: 'criaturas',
        loadComponent: () =>
          import('./pages/criaturas/criaturas.page').then(
            (m) => m.CriaturasPage
          ),
      },
      {
        path: 'materiales',
        loadComponent: () =>
          import('./pages/materiales/materiales.page').then(
            (m) => m.MaterialesPage
          ),
      },
    ],
  },
];
