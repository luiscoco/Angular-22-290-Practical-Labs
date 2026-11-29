# Prompt 275: Typed HTTP request context

Control an interceptor per request using HttpContextToken instead of a query parameter.

## Run

From the workspace root, run `npm ci` then `npm start`. Open http://localhost:4200/prompt-275.

Start `npm run api` in a separate terminal for the real classroom HTTP endpoint.

## Expected behavior

Both requests load the catalog while their interceptor tracing policies differ.

![Application output](../../../../docs/screenshots/prompt-275.png)

## Concepts explained

- HttpContextToken
- Typed metadata
- Interceptor policy

## Try it step by step

1. Start the classroom API.
2. Run traced and untraced requests.
3. Confirm the context controls local interception without adding URL parameters.

## How the code works

The token carries in-memory request metadata. It is not sent to the server as a header or query parameter. A route-level HttpClient environment provider installs the lesson interceptor; the displayed log and the interceptor resolve the same root-owned log service. Both requests still reach the real classroom API.

## Working TypeScript

```typescript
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
```

## Working template

```html
<h2>Per-request interceptor context</h2>
<button (click)="load(true)">Load with tracing</button
><button (click)="load(false)">Load without tracing</button>
<pre>{{ log.events() | json }}</pre>
```

## Verify and experiment

Run `npm run build:all` for production compilation. Run `npm test -- --watch=false` for unit tests and `npm run test:e2e -- tests/extension-271-290.spec.ts` for the extension workflows. The application starts the ordinary development server; Playwright starts any additional configured servers.

Change one behavior, predict the result, and repeat the observation steps. Examples explicitly labeled local demonstrate framework behavior without pretending to call a production service.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Primary reference

https://angular.dev/guide/http/interceptors

## Route-level HTTP wiring

The studio route installs this interceptor in an environment injector:

```typescript
providers: [provideHttpClient(withInterceptors([contextInterceptor]))];
```

See [workspace routes](../../app.routes.ts).
