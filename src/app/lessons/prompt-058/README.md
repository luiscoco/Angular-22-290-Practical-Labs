# Prompt 058: Observable interoperability

Convert RxJS Observables to Signals using toSignal().

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-058**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The API response replaces []; a request error follows the documented empty-array policy.

![Application output](../../../../docs/screenshots/prompt-058.png)

## Concepts explained through this application

- **toSignal()**: Subscribe and expose the latest value.
- **initialValue**: Supply a value before an emission.
- **Lifetime**: Subscription follows its injection context.

toSignal subscribes once in the component injection context and exposes the latest Observable emission. initialValue defines the pre-response state; catchError deliberately maps failures to an empty array for this focused example.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';

@Component({
  selector: 'app-prompt-058',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly tags = toSignal(
    inject(HttpClient)
      .get<string[]>('/api/tags')
      .pipe(catchError(() => of([]))),
    { initialValue: [] },
  );
}
```

### Working template

```html
<h2>Observable to Signal</h2>
<p>Tags: {{tags() | json}}</p>
<p>Before the HTTP response, the value is an empty array.</p>
```

## Try it step by step

1. Start the classroom API with npm run api.
2. Reload and inspect the tags request.
3. Stop the API and reload to compare the explicit empty fallback.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Creating toSignal repeatedly in a template or computed.
- Forgetting that errors need a deliberate policy.
- Conflating an empty result with a failed request in real UI.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/ecosystem/rxjs-interop
- https://angular.dev/guide/http/making-requests
