# Prompt 093: Route parameters

Build product details pages using dynamic URL parameters.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-093**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The displayed ID matches the final segment of the current route.

![Application output](../../../../docs/screenshots/prompt-093.png)

## Concepts explained through this application

- **Path parameter**: Identify a resource in the URL.
- **paramMap**: Observe parameter changes.
- **switchMap**: Replace a pending detail request.

paramMap exposes route parameter changes instead of a one-time snapshot. Converting it once to a Signal keeps a reused routed component synchronized.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

@Component({
  selector: 'app-prompt-093',
  standalone: true,
  imports: [RouterLink],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly id = toSignal(inject(ActivatedRoute).paramMap.pipe(map((p) => p.get('id') ?? '')), {
    requireSync: true,
  });
}
```

### Working template

```html
<h2>Reactive path parameter</h2>
<a routerLink="/prompt-093/42">Course 42</a> | <a routerLink="/prompt-093/84">Course 84</a>
<p>Current course ID: {{id()}}</p>
```

## Try it step by step

1. Navigate between IDs.
2. Observe component reuse with parameter updates.
3. Reload the deep URL directly.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Reading a one-time snapshot when the same component can receive new parameters.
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
