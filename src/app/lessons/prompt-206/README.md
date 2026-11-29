# Prompt 206: CSRF protection

Demonstrate Angular XSRF configuration and matching backend enforcement.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-206**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The server rejects a missing token and accepts the correctly paired cookie/header.

![Application output](../../../../docs/screenshots/prompt-206.png)

## Concepts explained through this application

- **XSRF token**: Bind request to session.
- **Header**: Carry the token.
- **Backend**: Verify every protected mutation.

Angular adds the default XSRF header to eligible same-origin mutating requests. The backend must compare the token and enforce origin/session protections; a browser header alone is not validation.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-prompt-206',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly http = inject(HttpClient);
  readonly result = signal('Not submitted');
  seed() {
    this.http.get('/api/xsrf').subscribe(() => this.result.set('XSRF cookie issued'));
  }
  submit() {
    this.http.post('/api/secure-write', { message: 'Student update' }).subscribe({
      next: () => this.result.set('Accepted with matching XSRF header and cookie'),
      error: (error) => this.result.set('Rejected: ' + error.status),
    });
  }
}
```

### Working template

```html
<h2>CSRF token agreement</h2>
<button (click)="seed()">Issue XSRF cookie</button
><button (click)="submit()">Submit protected update</button>
<p role="status">{{result()}}</p>
<p>Inspect the same-origin POST: Angular copies XSRF-TOKEN into X-XSRF-TOKEN.</p>
```

## Try it step by step

1. Submit before issuing a cookie.
2. Issue the cookie and submit again.
3. Inspect the request header and server validation.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming client header configuration alone prevents CSRF.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/http/security
