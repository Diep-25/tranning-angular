import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const isLogin = !!localStorage.getItem('login')

  if (isLogin) {
    return true
  }

  return router.createUrlTree(['login'])
};
