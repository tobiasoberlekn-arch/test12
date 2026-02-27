import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';
import { guestGuard } from './core/guest.guard';
import { LoginPageComponent } from './features/auth/login-page.component';
import { DashboardPageComponent } from './features/dashboard/dashboard-page.component';

// Zentrale Routing-Konfiguration der Anwendung.
// Bei wachsender App werden hier weitere Feature-Routen ergänzt
// (z. B. lazy-loaded Bereiche für bessere Skalierung).
export const appRoutes: Routes = [
  {
    // Default-Route der Anwendung.
    path: '',
    // Startseite: Dashboard mit Health- und User-Übersicht.
    component: DashboardPageComponent,
    canActivate: [authGuard]
  },
  {
    // Login-Route für das Auth-Feature.
    path: 'login',
    component: LoginPageComponent,
    canActivate: [guestGuard]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
