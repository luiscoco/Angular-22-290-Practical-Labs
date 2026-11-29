# Prompt 116: Timeouts and retries

Add bounded retries with exponential backoff for safe requests.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-116**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The flaky read recovers and the slow read reports a timeout.

![Application output](../../../../docs/screenshots/prompt-116.png)

## Concepts explained through this application

- **Timeout**: Bound an attempt.
- **Retry count**: Limit repeated attempts.
- **Backoff**: Delay transient failures progressively.

retry resubscribes within a bounded policy. timeout ends an overlong wait. Retrying state-changing requests requires a separate idempotency decision.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { delay, retry, switchMap, timeout } from 'rxjs';

@Component({
  selector: 'app-prompt-116',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly result = signal('Ready');
  retryRead() {
    this.http
      .post('/api/reset', {})
      .pipe(switchMap(() => this.http.get('/api/flaky').pipe(retry({ count: 2, delay: 100 }))))
      .subscribe({
        next: (data) => this.result.set(JSON.stringify(data)),
        error: () => this.result.set('Retry budget exhausted'),
      });
  }
  slowRead() {
    this.http
      .get('/api/courses/signals?delay=2000')
      .pipe(timeout({ first: 400 }))
      .subscribe({
        next: () => this.result.set('Completed'),
        error: () => this.result.set('Timed out after 400ms'),
      });
  }
}
```

### Working template

```html
<h2>Bounded retries and timeouts</h2>
<button (click)="retryRead()">Retry a transient GET</button
><button (click)="slowRead()">Timeout a slow GET</button>
<p role="status">{{result()}}</p>
```

## Try it step by step

1. Run the transient GET and inspect its failed then successful requests.
2. Run the slow GET.
3. Discuss why retry is scoped to the read rather than the reset mutation.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Applying unlimited retry to every failure.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/http/making-requests
- https://angular.dev/guide/http/interceptors
