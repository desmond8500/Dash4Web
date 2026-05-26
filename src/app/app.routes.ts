import { Routes } from '@angular/router';
import { DashboardPage } from './pages/dashboard-page/dashboard-page';
import { ClientsPage } from './pages/erp/clients-page/clients-page';
import { ClientPage } from './pages/erp/client-page/client-page';
import { ProjetPage } from './pages/erp/projet-page/projet-page';
import { ProjetsPage } from './pages/erp/projets-page/projets-page';
import { ResetPasswordPage } from './pages/reset-password-page/reset-password-page';
import { RegisterPage } from './pages/register-page/register-page';
import { LoginPage } from './pages/login-page/login-page';
import { PlanPage } from './pages/erp/plan-page/plan-page';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardPage },
  // Auth
  { path: 'login', component: LoginPage },
  { path: 'register', component: RegisterPage },
  { path: 'reset', component: ResetPasswordPage },
  // ERP
  { path: 'clients', component: ClientsPage },
  { path: 'client/:client_id', component: ClientPage },
  { path: 'projets/:client_id', component: ProjetsPage },
  { path: 'projet/:id', component: ProjetPage },
  { path: 'plan', component: PlanPage },
];
