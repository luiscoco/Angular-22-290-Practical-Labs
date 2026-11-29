import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { of, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class HttpLog {
  readonly events = signal<string[]>([]);
}
@Injectable({ providedIn: 'root' })
export class HeaderSession {
  readonly token = signal('');
}
@Injectable({ providedIn: 'root' })
export class ClassroomCache {
  readonly responses = new Map<string, HttpResponse<unknown>>();
  readonly hits = signal(0);
  clear() {
    this.responses.clear();
    this.hits.set(0);
  }
}
export const classroomInterceptor: HttpInterceptorFn = (request, next) => {
  const log = inject(HttpLog),
    session = inject(HeaderSession),
    cache = inject(ClassroomCache);
  let req = request;
  if (req.url.startsWith('/api/') && req.urlWithParams.includes('lesson=114'))
    req = req.clone({ setHeaders: { 'X-Course-Lesson': '114' } });
  if (req.url.startsWith('/api/') && req.urlWithParams.includes('lesson=117') && session.token())
    req = req.clone({ setHeaders: { Authorization: 'Bearer ' + session.token() } });
  const cached = req.method === 'GET' && req.urlWithParams.includes('lesson=119');
  if (cached && cache.responses.has(req.urlWithParams)) {
    cache.hits.update((n) => n + 1);
    return of(cache.responses.get(req.urlWithParams)!.clone());
  }
  return next(req).pipe(
    tap({
      next: (event) => {
        if (event instanceof HttpResponse) {
          if (req.urlWithParams.includes('lesson='))
            log.events.update((xs) => [
              ...xs.slice(-19),
              req.method + ' ' + req.urlWithParams + ' → ' + event.status,
            ]);
          if (cached) cache.responses.set(req.urlWithParams, event.clone());
        }
      },
      error: () => {
        if (req.urlWithParams.includes('lesson='))
          log.events.update((xs) => [...xs.slice(-19), 'Request failed: ' + req.url]);
      },
    }),
  );
};
