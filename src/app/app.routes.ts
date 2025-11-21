import { Routes } from '@angular/router';
import { InterterfazPage } from './features/interterfaz-page/interterfaz-page';

export const routes: Routes = [
  {
    path: '',
    component: InterterfazPage,
  },
  {
    path: 'heuristica',
    loadChildren: () =>
      import('./features/heuristicas/routes.heuristicas').then((m) => m.heuristicaRoutes),
  },
];
