# Prompt 120: API orchestration

Coordinate concurrent, dependent, and cancellable HTTP requests.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-120**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

A single dashboard result combines the resolved user, orders and products.

![Application output](../../../../docs/screenshots/prompt-120.png)

## Concepts explained through this application

- **forkJoin**: Await independent finite requests.
- **switchMap**: Begin dependent retrieval.
- **Unsubscribe**: Cancel pending HTTP work.

switchMap uses the user result to construct dependent work. forkJoin waits for finite requests in parallel and emits a combined result when they all complete.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { forkJoin, of, switchMap } from 'rxjs';
import { required } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-120',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly result = signal<unknown>(null);
  load() {
    this.http
      .get<{ id: number }>('/api/me')
      .pipe(
        switchMap((user) =>
          forkJoin({
            user: of(user),
            orders: this.http.get('/api/orders?userId=' + user.id),
            products: this.http.get('/api/products'),
          }),
        ),
      )
      .subscribe({
        next: (value) => this.result.set(value),
        error: () => this.result.set({ error: 'One required request failed' }),
      });
  }
}
```

### Working template

```html
<h2>Dependent then parallel API work</h2>
<button (click)="load()">Load dashboard data</button>
<pre>{{result() | json}}</pre>
```

## Try it step by step

1. Start the API and load data.
2. Inspect the user request preceding orders/products.
3. Discuss forkJoin’s all-required failure policy.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using forkJoin with an input that never completes.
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
