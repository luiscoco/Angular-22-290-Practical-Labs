# Prompt 204: OAuth 2.0 and OIDC

Implement login using Authorization Code with PKCE or a secure BFF architecture.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-204**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The local BFF establishes a cookie session and the UI displays safe user claims, with no token stored by Angular.

![Application output](../../../../docs/screenshots/prompt-204.png)

## Concepts explained through this application

- **BFF**: Keep tokens server-side.
- **Cookie**: HttpOnly session transport.
- **OIDC**: Verify identity on the backend.

The UI asks a BFF for user information; it never implements an invented OAuth exchange. The local identity adapter makes the cookie workflow observable, while external OIDC integration is separately configured.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-prompt-204',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly http = inject(HttpClient);
  readonly session = signal<unknown>(null);
  readonly status = signal('Signed out');
  refresh() {
    this.http.get('/bff/user').subscribe({
      next: (value) => {
        this.session.set(value);
        this.status.set('Session loaded');
      },
      error: () => this.status.set('No session'),
    });
  }
  login() {
    window.location.assign('/bff/login');
  }
  logout() {
    this.http.delete('/api/session').subscribe(() => {
      this.session.set(null);
      this.status.set('Signed out');
    });
  }
}
```

### Working template

```html
<h2>Backend-for-frontend session boundary</h2>
<button (click)="login()">Log in through BFF</button
><button (click)="refresh()">Read session</button><button (click)="logout()">Log out</button>
<p role="status">{{status()}}</p>
<pre>{{session() | json}}</pre>
<p>
  The included classroom BFF simulates identity locally. Configure the production OIDC adapter to
  complete an external Authorization Code + PKCE exchange.
</p>
```

## Try it step by step

1. Use the classroom login and inspect its HttpOnly cookie.
2. Read the session; no bearer token is returned to JavaScript.
3. Follow the production adapter README to connect a real issuer.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Storing BFF access or refresh tokens in browser storage.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Supporting file: oidc-contract.md](oidc-contract.md)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://openid.net/specs/openid-connect-core-1_0.html
- https://www.rfc-editor.org/rfc/rfc9700.html
