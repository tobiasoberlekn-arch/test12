import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthStateService } from './auth-state.service';

// Leitet eingeloggte Nutzer von öffentlichen Auth-Seiten auf das Dashboard um.
export const guestGuard: CanActivateFn = () => {
  const router = inject(Router);
  const authState = inject(AuthStateService);

  if (!authState.isAuthenticated()) {
    return true;
  }

  return router.createUrlTree(['/']);
};
