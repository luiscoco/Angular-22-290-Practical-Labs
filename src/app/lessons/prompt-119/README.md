# Prompt 119: HTTP caching

Implement conditional requests using ETag and cache-control behavior.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-119**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

A repeated read uses the in-memory response; invalidation obtains a new read.

![Application output](../../../../docs/screenshots/prompt-119.png)

## Concepts explained through this application

- **ETag**: Identify a representation.
- **Validation**: Reuse unchanged content.
- **Cache-Control**: Declare the server cache policy.

The tagged interceptor caches public GET responses by URL. Invalidation clears that application cache and changes a version key, avoiding confusion with the browser HTTP cache. Private data is not included in this demonstration cache.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { from } from 'rxjs';

import { ClassroomCache } from '../../http-support';

@Component({
  selector: 'app-prompt-119',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly cache = inject(ClassroomCache);
  readonly version = signal(0);
  readonly result = signal<unknown>(null);
  load() {
    this.http
      .get('/api/public/catalog?lesson=119&v=' + this.version())
      .subscribe((data) => this.result.set(data));
  }
  invalidate() {
    this.cache.clear();
    this.version.update((n) => n + 1);
    this.load();
  }
}
```

### Working template

```html
<h2>Explicit read cache</h2>
<button (click)="load()">Read public catalog</button
><button (click)="invalidate()">Invalidate and refresh</button>
<p>Interceptor cache hits: {{cache.hits()}}</p>
<pre>{{result() | json}}</pre>
```

## Try it step by step

1. Read twice and compare Network with cache hits.
2. Invalidate and inspect the fresh versioned URL.
3. Compare this in-memory policy with server Cache-Control and ETag headers.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Treating HttpClient as an automatic application data cache.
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
