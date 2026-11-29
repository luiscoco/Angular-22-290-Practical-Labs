# Prompt 104: Router events

Create a navigation progress indicator and log navigation failures.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-104**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Each completed query navigation appends its final URL.

![Application output](../../../../docs/screenshots/prompt-104.png)

## Concepts explained through this application

- **Events**: Observe navigation progress.
- **Terminal event**: Settle the indicator.
- **Failure**: Record navigation errors.

Router.events exposes navigation lifecycle events. Filtering to NavigationEnd records completed outcomes; takeUntilDestroyed ties this observer to the component lifetime.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';

@Component({
  selector: 'app-prompt-104',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly router = inject(Router);
  readonly events = signal<string[]>([]);
  readonly navigation = signal(0);
  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => this.events.update((xs) => [...xs, event.urlAfterRedirects]));
  }
  navigate() {
    this.navigation.update((n) => n + 1);
    this.router.navigate([], { queryParams: { step: this.navigation() } });
  }
}
```

### Working template

```html
<h2>Router lifecycle events</h2>
<button (click)="navigate()">Create another navigation</button>
<pre>{{events() | json}}</pre>
```

## Try it step by step

1. Create query-state navigations.
2. Inspect completed NavigationEnd URLs.
3. Navigate away and observe the subscription’s owner is destroyed.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Settling progress only on NavigationEnd.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/routing
- https://angular.dev/guide/routing/define-routes
