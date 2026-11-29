# Prompt 127: Shared streams

Use shareReplay() while avoiding stale data and subscription leaks.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-127**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Two initial consumers share one HTTP request and a later consumer receives the replayed result.

![Application output](../../../../docs/screenshots/prompt-127.png)

## Concepts explained through this application

- **Shared replay**: Reuse the latest retrieval.
- **refCount**: Release an active source when unused.
- **Invalidation**: Request fresh data deliberately.

defer makes source subscription observable in this lab. shareReplay shares the request and caches its latest value for these consumers; its completion/caching policy should be chosen deliberately.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { defer, shareReplay } from 'rxjs';

@Component({
  selector: 'app-prompt-127',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly requests = signal(0);
  readonly shared = defer(() => {
    this.requests.update((n) => n + 1);
    return this.http.get<string[]>('/api/tags');
  }).pipe(shareReplay({ bufferSize: 1, refCount: true }));
  readonly first = toSignal(this.shared, { initialValue: [] });
  readonly second = toSignal(this.shared, { initialValue: [] });
  readonly third = signal<string[]>([]);
  subscribeLater() {
    this.shared.subscribe((value) => this.third.set(value));
  }
}
```

### Working template

```html
<h2>Share one HTTP stream</h2>
<p>Source subscriptions: {{requests()}}</p>
<p>First: {{first() | json}}</p>
<p>Second: {{second() | json}}</p>
<button (click)="subscribeLater()">Subscribe after completion</button>
<p>Later: {{third() | json}}</p>
```

## Try it step by step

1. Start the API and reload.
2. Inspect one request feeding both consumers.
3. Subscribe later and observe the replayed completed result.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Retaining shared user-specific data across authentication changes.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://rxjs.dev/guide/operators
- https://angular.dev/ecosystem/rxjs-interop
