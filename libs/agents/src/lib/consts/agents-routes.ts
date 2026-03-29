import { Routes } from '@angular/router';
import { AgentsMainPageComponent } from '../agents-main-page-feature';
import { AgentsTablePageComponent } from '../agents-table-page-feature';

export const agentsRoutes: Routes = [
  {
    path: '',
    component: AgentsMainPageComponent,
  },
  {
    path: 'table',
    component: AgentsTablePageComponent,
  },
];
