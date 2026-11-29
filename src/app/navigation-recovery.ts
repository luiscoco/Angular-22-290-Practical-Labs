import { inject } from '@angular/core';
import { NavigationError, RedirectCommand, Router } from '@angular/router';
export function recoverLessonNavigation(failure: NavigationError) {
  if (failure.url.startsWith('/prompt-278/'))
    return new RedirectCommand(inject(Router).parseUrl('/prompt-278/recovered'));
  return undefined;
}
