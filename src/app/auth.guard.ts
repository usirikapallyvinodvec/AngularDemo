import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {

   const router = inject(Router);
   const isLoggedIn = false;
  if (isLoggedIn) {
    return true;
  } else {
    alert('Access Denied! Please login');
     router.navigate(['/home']); 
    return false;
  }

};
