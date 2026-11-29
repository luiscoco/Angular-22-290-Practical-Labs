# Prompt 276: Fetch and XHR backends

Compare scoped Fetch and XHR clients with real HTTP requests and event streams.

## Run

From the workspace root, run `npm ci` then `npm start`. Open http://localhost:4200/prompt-276.

Start `npm run api` in a separate terminal for the real classroom HTTP endpoint.

## Expected behavior

Both independently configured backends emit a successful Response event.

![Application output](../../../../docs/screenshots/prompt-276.png)

## Concepts explained

- withFetch
- withXhr
- HTTP events

## Try it step by step

1. Start the API and run both clients.
2. Inspect their event lists and browser Network details.
3. Compare Fetch-specific options with XHR upload-progress support.

## How the code works

Each child creates an EnvironmentInjector containing provideHttpClient with its chosen backend, then obtains HttpClient from that scope. The child destroys the scope through DestroyRef. This avoids placing EnvironmentProviders in a component providers array. Both clients make real GET requests; Fetch-specific request options and XHR upload progress have different capabilities.

## Working TypeScript

```typescript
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
```

## Working template

```html
<h2>HTTP backend comparison</h2>
<fetch-client /><xhr-client />
<p>
  Inspect Network while loading both clients. Fetch does not support upload progress; the XHR upload
  example is prompt 118.
</p>
```

## Verify and experiment

Run `npm run build:all` for production compilation. Run `npm test -- --watch=false` for unit tests and `npm run test:e2e -- tests/extension-271-290.spec.ts` for the extension workflows. The application starts the ordinary development server; Playwright starts any additional configured servers.

Change one behavior, predict the result, and repeat the observation steps. Examples explicitly labeled local demonstrate framework behavior without pretending to call a production service.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Primary reference

https://angular.dev/guide/http/making-requests
