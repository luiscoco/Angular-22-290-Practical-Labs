import { recoverLessonNavigation } from './navigation-recovery';
import { withNavigationErrorHandler } from '@angular/router';
import { ErrorHandler } from '@angular/core';
import { CourseErrorHandler } from './error-support';

import { registerLocaleData } from '@angular/common';
import { provideHttpClient, withInterceptors, withXhr } from '@angular/common/http';
import ar from '@angular/common/locales/ar';
import es from '@angular/common/locales/es';
import {
  ApplicationConfig,
  isDevMode,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import {
  provideRouter,
  RouteReuseStrategy,
  withAutoCleanupInjectors,
  withComponentInputBinding,
  withErrorBoundaries,
  withExperimentalPlatformNavigation,
  withInMemoryScrolling,
  withPreloading,
  withRouterResources,
  withViewTransitions,
} from '@angular/router';
import { provideServiceWorker } from '@angular/service-worker';
import { provideStore } from '@ngrx/store';
import { provideTranslateService } from '@ngx-translate/core';
import { routes } from './app.routes';
import { architectureReducer } from './classic-state';
import { BOOT_STATUS, COURSE_TITLE } from './course.tokens';
import { classroomInterceptor } from './http-support';
import { LessonReuseStrategy, SelectivePreloading } from './routing-support';
import { workerScript } from './worker-script';
const experimental =
  typeof window !== 'undefined' &&
  'navigation' in window &&
  new URL(window.location.href).searchParams.get('platformNavigation') === '1';
registerLocaleData(es);
registerLocaleData(ar);
export const appConfig: ApplicationConfig = {
  providers: [
    { provide: ErrorHandler, useClass: CourseErrorHandler },
    provideTranslateService(),
    provideServiceWorker(isDevMode() ? 'ngsw-worker.js' : workerScript(), {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000',
    }),
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withXhr(), withInterceptors([classroomInterceptor])),
    provideStore({ architecture: architectureReducer }),
    provideRouter(
      routes,
      withNavigationErrorHandler(recoverLessonNavigation),
      withComponentInputBinding(),
      withRouterResources(),
      withErrorBoundaries(),
      withViewTransitions({
        skipInitialTransition: true,
        onViewTransitionCreated: ({ transition }) => {
          if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
            void transition.ready.catch(() => undefined);
            transition.skipTransition();
          }
        },
      }),
      withPreloading(SelectivePreloading),
      withAutoCleanupInjectors(),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
      ...(experimental ? [withExperimentalPlatformNavigation()] : []),
    ),
    { provide: RouteReuseStrategy, useClass: LessonReuseStrategy },
    { provide: COURSE_TITLE, useValue: 'Angular Practical Learning Studio' },
    provideAppInitializer(() =>
      Promise.resolve().then(() => BOOT_STATUS.set('Initialized before bootstrap')),
    ),
  ],
};
