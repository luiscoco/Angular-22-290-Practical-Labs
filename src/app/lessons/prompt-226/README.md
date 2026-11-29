# Prompt 226: Offline applications

Cache application assets and selected data for offline use.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-226**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Previously cached public data remains readable offline, while missing cache data produces recovery guidance.

![Application output](../../../../docs/screenshots/prompt-226.png)

## Concepts explained through this application

- **Asset cache**: Version application files.
- **Data group**: Cache selected API data.
- **Freshness**: Prefer current network data.

ngsw-config.json caches selected public GET responses with a bounded freshness policy. A failed first-ever offline request remains an error; the UI does not pretend unavailable data exists.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { from } from 'rxjs';

@Component({
  selector: 'app-prompt-226',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly http = inject(HttpClient);
  readonly data = signal<unknown>(null);
  readonly status = signal('Ready');
  load() {
    this.http.get('/api/public/catalog').subscribe({
      next: (value) => {
        this.data.set(value);
        this.status.set('Catalog loaded from network or configured worker cache');
      },
      error: () => this.status.set('No cached response available; reconnect and load once'),
    });
  }
}
```

### Working template

```html
<h2>Offline public catalog</h2>
<button (click)="load()">Load cached catalog</button>
<p role="status">{{status()}}</p>
<pre>{{data() | json}}</pre>
<p>
  Use the production PWA server, load once online, then switch the browser offline. Private API
  routes are excluded from the worker data cache.
</p>
```

## Try it step by step

1. Use the production PWA server and load online.
2. Wait for worker control, then go offline.
3. Load again and inspect the configured public-only freshness cache.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Caching personalized API responses under a shared public policy.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/ecosystem/service-workers/config
