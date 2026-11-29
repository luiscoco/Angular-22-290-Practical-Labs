import { HttpClient } from '@angular/common/http';
import { DestroyRef, Injectable, inject, signal } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  BaseRouteReuseStrategy,
  CanActivateFn,
  CanDeactivateFn,
  DetachedRouteHandle,
  PreloadingStrategy,
  ResolveFn,
  Route,
  Router,
} from '@angular/router';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class RoutingSession {
  readonly signedIn = signal(false);
}

export const courseGuard: CanActivateFn = () =>
  inject(RoutingSession).signedIn()
    ? true
    : inject(Router).createUrlTree(['/prompt-098'], { queryParams: { denied: true } });

export const courseResolver: ResolveFn<{ id: string; title: string }> = (route) =>
  inject(HttpClient).get<{ id: string; title: string }>(
    '/api/courses/' + encodeURIComponent(route.paramMap.get('id') ?? ''),
  );

interface DraftOwner {
  dirty: () => boolean;
}
export const unsavedGuard: CanDeactivateFn<DraftOwner> = (component) =>
  !component.dirty() ||
  typeof window === 'undefined' ||
  window.confirm('Discard the unsaved classroom draft?');

@Injectable({ providedIn: 'root' })
export class SelectivePreloading implements PreloadingStrategy {
  readonly events = signal<string[]>([]);
  preload(route: Route, load: () => Observable<unknown>): Observable<unknown> {
    if (!route.data?.['preload']) return of(null);
    this.events.update((xs) => [...xs, 'Preloading ' + route.path]);
    return load();
  }
}

@Injectable()
export class LessonReuseStrategy extends BaseRouteReuseStrategy {
  private readonly handles = new Map<string, DetachedRouteHandle>();
  override shouldDetach(route: ActivatedRouteSnapshot): boolean {
    return route.data['reuse'] === true;
  }
  override store(route: ActivatedRouteSnapshot, handle: DetachedRouteHandle | null): void {
    const key = route.routeConfig?.path ?? '';
    if (handle) this.handles.set(key, handle);
    else this.handles.delete(key);
  }
  override shouldAttach(route: ActivatedRouteSnapshot): boolean {
    return route.data['reuse'] === true && this.handles.has(route.routeConfig?.path ?? '');
  }
  override retrieve(route: ActivatedRouteSnapshot): DetachedRouteHandle | null {
    return this.handles.get(route.routeConfig?.path ?? '') ?? null;
  }
  retrieveStoredRouteHandles(): DetachedRouteHandle[] {
    return [...this.handles.values()];
  }
  override shouldDestroyInjector(route: Route): boolean {
    return route.data?.['cleanup'] === true;
  }
}

@Injectable({ providedIn: 'root' })
export class LifetimeLog {
  readonly events = signal<string[]>([]);
  nextId = 0;
}

@Injectable()
export class ScopedRouteService {
  constructor() {
    const log = inject(LifetimeLog);
    const id = ++log.nextId;
    queueMicrotask(() => log.events.update((xs) => [...xs, 'Created route service ' + id]));
    inject(DestroyRef).onDestroy(() =>
      queueMicrotask(() => log.events.update((xs) => [...xs, 'Destroyed route service ' + id])),
    );
  }
}
