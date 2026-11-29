import { Component, Injectable, inject, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { HttpClient, HttpContext, HttpContextToken, HttpInterceptorFn } from '@angular/common/http';
const TRACE_REQUEST = new HttpContextToken<boolean>(() => false);
@Injectable({ providedIn: 'root' })
export class ContextLog {
  readonly events = signal<string[]>([]);
}
export const contextInterceptor: HttpInterceptorFn = (request, next) => {
  const log = inject(ContextLog);
  log.events.update((xs) => [
    ...xs,
    request.context.get(TRACE_REQUEST) ? 'Trace enabled' : 'Trace skipped',
  ]);
  return next(request);
};
@Component({
  selector: 'app-prompt-275',
  imports: [JsonPipe],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly http = inject(HttpClient);
  readonly log = inject(ContextLog);
  load(trace: boolean) {
    this.http
      .get('/api/public/catalog', { context: new HttpContext().set(TRACE_REQUEST, trace) })
      .subscribe({
        next: () => this.log.events.update((xs) => [...xs, 'Response received']),
        error: () => this.log.events.update((xs) => [...xs, 'Start npm run api']),
      });
  }
}
