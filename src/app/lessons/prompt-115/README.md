# Prompt 115: Error handling

Convert HTTP failures into typed application errors.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-115**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The UI reports the controlled HTTP failure and remains interactive.

![Application output](../../../../docs/screenshots/prompt-115.png)

## Concepts explained through this application

- **Typed error**: Expose a stable application shape.
- **HTTP status**: Preserve useful failure information.
- **Unknown case**: Handle other failures deliberately.

HttpErrorResponse exposes transport/status information. The subscriber maps failure to safe user feedback without dumping server traces or swallowing the failure as success.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-prompt-115',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly state = signal('Ready');
  load() {
    this.state.set('Loading');
    this.http.get('/api/error?status=500&lesson=115').subscribe({
      next: () => this.state.set('Unexpected success'),
      error: (error: HttpErrorResponse) =>
        this.state.set('Request failed with HTTP ' + error.status + '. Retry when ready.'),
    });
  }
}
```

### Working template

```html
<h2>Deliberate HTTP error state</h2>
<button (click)="load()">Run controlled failing request</button>
<p role="status">{{state()}}</p>
```

## Try it step by step

1. Run the known failing endpoint.
2. Inspect HTTP 500 in Network.
3. Observe the controlled UI instead of an unhandled subscription error.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Exposing raw technical errors as trusted UI content.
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
