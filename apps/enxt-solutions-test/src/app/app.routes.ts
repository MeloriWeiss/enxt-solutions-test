import { Routes } from '@angular/router';
import { BaseLayoutComponent } from '@et/layout';
import { canActivateAuth } from '@et/auth';
import { ErrorComponent } from '@et/shared';
import { agentsRoutes } from '@et/agents';

export const routes: Routes = [
  {
    path: '',
    component: BaseLayoutComponent,
    children: [
      {
        path: '',
        redirectTo: 'agents',
        pathMatch: 'full',
      },
      {
        path: 'agents',
        children: agentsRoutes,
      },
    ],
    canActivate: [canActivateAuth],
  },
  {
    path: '**',
    component: ErrorComponent,
  },
];
