import { Routes } from '@angular/router';
import { DashboardPage } from './pages/dashboard-page/dashboard-page';
import { ClientsPage } from './pages/erp/clients-page/clients-page';
import { ClientPage } from './pages/erp/client-page/client-page';
import { ProjetPage } from './pages/erp/projet-page/projet-page';
import { ProjetsPage } from './pages/erp/projets-page/projets-page';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardPage },
  // Auth
  { path: 'clients', component: ClientsPage },
  { path: 'client/:client_id', component: ClientPage },
  { path: 'projets/:client_id', component: ProjetsPage },
  { path: 'projet/:id', component: ProjetPage },
  // ERP
  { path: 'clients', component: ClientsPage },
];
