import { CanDeactivateFn } from '@angular/router';

export const canDeactivateGuard: CanDeactivateFn<any> = (component, route, state) => {

  const confirmLeave = confirm("Do you want to leave this page?");

  return confirmLeave;
};
