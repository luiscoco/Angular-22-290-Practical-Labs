# Prompt 207: API security

Handle CORS, authentication failures, and API error exposure safely.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-207**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Each status produces an appropriate safe message rather than raw backend internals.

![Application output](../../../../docs/screenshots/prompt-207.png)

## Concepts explained through this application

- **CORS**: Server-controlled browser access.
- **401**: Authentication required.
- **403**: Authenticated but forbidden.

User-facing messages map status categories without exposing exception traces or secret configuration. Credentialed CORS requires a specific permitted origin; wildcard origins are not a session authorization strategy.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { required } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-207',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly http = inject(HttpClient);
  readonly status = signal('Ready');
  request(code: number) {
    this.http.get('/api/error?status=' + code).subscribe({
      error: (error: HttpErrorResponse) =>
        this.status.set(
          error.status === 401
            ? 'Sign in required'
            : error.status === 403
              ? 'Permission denied'
              : 'Request failed. Try again later.',
        ),
    });
  }
}
```

### Working template

```html
<h2>Safe API failure messages</h2>
<button (click)="request(401)">401 authentication</button
><button (click)="request(403)">403 authorization</button
><button (click)="request(500)">500 server error</button>
<p role="alert">{{status()}}</p>
```

## Try it step by step

1. Compare 401 and 403 messages.
2. Inspect the sanitized 500 response.
3. Review the explicit origin allowlist in tools/api.mjs; CORS is not authentication.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Displaying backend stack traces or logging credential-bearing request headers.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/best-practices/security
- https://angular.dev/guide/http/making-requests
