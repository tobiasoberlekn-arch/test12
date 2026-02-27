import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthStateService } from './auth-state.service';

// Verhindert Zugriff auf geschützte Routen ohne vorhandenes JWT im Local Storage.
export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const authState = inject(AuthStateService);

  if (authState.isAuthenticated()) {
    return true;
  }

  return router.createUrlTree(['/login']);
};
