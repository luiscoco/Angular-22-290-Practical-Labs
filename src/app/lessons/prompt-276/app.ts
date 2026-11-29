import {
  Component,
  DestroyRef,
  EnvironmentInjector,
  createEnvironmentInjector,
  inject,
  signal,
} from '@angular/core';
import { JsonPipe } from '@angular/common';
import {
  HttpClient,
  HttpEventType,
  provideHttpClient,
  withFetch,
  withXhr,
} from '@angular/common/http';
@Component({
  selector: 'fetch-client',
  template:
    '<h3>Fetch client</h3><button (click)="load()">Load with Fetch</button><pre>{{events() | json}}</pre>',
  imports: [JsonPipe],
})
class FetchClient {
  private readonly scope = createEnvironmentInjector(
    [provideHttpClient(withFetch())],
    inject(EnvironmentInjector),
  );
  private readonly http = this.scope.get(HttpClient);
  constructor() {
    inject(DestroyRef).onDestroy(() => this.scope.destroy());
  }
  readonly events = signal<string[]>([]);
  load() {
    this.events.set([]);
    this.http
      .get('/api/public/catalog', {
        observe: 'events',
        reportProgress: true,
        cache: 'no-store',
        priority: 'high',
      })
      .subscribe({
        next: (event) => this.events.update((xs) => [...xs, HttpEventType[event.type]]),
        error: () => this.events.set(['Start npm run api']),
      });
  }
}
@Component({
  selector: 'xhr-client',
  template:
    '<h3>XHR client</h3><button (click)="load()">Load with XHR</button><pre>{{events() | json}}</pre>',
  imports: [JsonPipe],
})
class XhrClient {
  private readonly scope = createEnvironmentInjector(
    [provideHttpClient(withXhr())],
    inject(EnvironmentInjector),
  );
  private readonly http = this.scope.get(HttpClient);
  constructor() {
    inject(DestroyRef).onDestroy(() => this.scope.destroy());
  }
  readonly events = signal<string[]>([]);
  load() {
    this.events.set([]);
    this.http.get('/api/public/catalog', { observe: 'events', reportProgress: true }).subscribe({
      next: (event) => this.events.update((xs) => [...xs, HttpEventType[event.type]]),
      error: () => this.events.set(['Start npm run api']),
    });
  }
}
@Component({
  selector: 'app-prompt-276',
  imports: [FetchClient, XhrClient],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
