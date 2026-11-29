# Prompt 209: Secrets management

Separate public frontend configuration from confidential backend secrets.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-209**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Only allowlisted public values reach Angular; backend secrets are absent.

![Application output](../../../../docs/screenshots/prompt-209.png)

## Concepts explained through this application

- **Public config**: Visible to every user.
- **Secret**: Keep on the backend.
- **Boundary**: Proxy confidential operations.

Environment replacement chooses a build configuration, not a secret vault. The backend exposes only explicitly public settings and never serializes its process environment.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-prompt-209',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly publicConfig = {
    apiBase: '/api',
    deployment: 'classroom',
    oidcClientId: 'public-browser-client',
  };
  readonly server = signal<unknown>(null);
  private readonly http = inject(HttpClient);
  inspect() {
    this.http.get('/api/public-config').subscribe((value) => this.server.set(value));
  }
}
```

### Working template

```html
<h2>Public configuration boundary</h2>
<pre>{{publicConfig | json}}</pre>
<button (click)="inspect()">Read allowlisted server config</button>
<pre>{{server() | json}}</pre>
<p>Anything bundled into an Angular application is visible to its users.</p>
```

## Try it step by step

1. Inspect the browser bundle and public configuration response.
2. Review the server allowlist.
3. Keep signing keys, database passwords and client secrets in backend environment configuration.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming a frontend environment file hides confidential values.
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
