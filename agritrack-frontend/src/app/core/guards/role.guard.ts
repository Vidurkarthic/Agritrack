import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { TokenService } from '../services/token.service';
import { Role, ROLE_HOME } from '../models/role.model';

export const roleGuard = (allowed: Role[]): CanActivateFn => {
  return () => {
    const router = inject(Router);
    const tokenService = inject(TokenService);

    if (!tokenService.isLoggedIn()) {
      router.navigate(['/login']);
      return false;
    }
    const role = tokenService.getRole();
    if (role && allowed.includes(role)) {
      return true;
    }
    // Logged in but wrong role — bounce to their own dashboard
    if (role) {
      router.navigate([ROLE_HOME[role]]);
    } else {
      router.navigate(['/login']);
    }
    return false;
  };
};
