# Prompt 128: Error recovery

Implement catchError, retry, finalize, and fallback states.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-128**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The known failure becomes the explicitly labeled fallback after the retry budget ends.

![Application output](../../../../docs/screenshots/prompt-128.png)

## Concepts explained through this application

- **retry**: Repeat bounded work.
- **catchError**: Recover to a deliberate fallback.
- **finalize**: Run cleanup on every termination path.

retry allows one additional subscription. catchError then supplies a deliberate replacement Observable. A fallback must remain distinguishable from a genuinely successful server response.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, delay, of, retry } from 'rxjs';

@Component({
  selector: 'app-prompt-128',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly result = toSignal(
    inject(HttpClient)
      .get<{ message: string }>('/api/error?status=500')
      .pipe(
        retry({ count: 1, delay: 100 }),
        catchError(() => of({ message: 'Fallback after bounded retries' })),
      ),
    { initialValue: { message: 'Loading' } },
  );
}
```

### Working template

```html
<h2>Recovery after a bounded retry</h2>
<p role="status">{{result().message}}</p>
```

## Try it step by step

1. Start the API and reload.
2. Inspect the two controlled failed requests.
3. Observe the final fallback rather than an unhandled error.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Clearing pending state only on successful completion.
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
