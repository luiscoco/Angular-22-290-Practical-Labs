# Prompt 117: Authentication headers

Attach access tokens using functional interceptors.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-117**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The echo endpoint reports whether the scoped request carried an Authorization header.

![Application output](../../../../docs/screenshots/prompt-117.png)

## Concepts explained through this application

- **Token source**: Read authentication state.
- **Trusted API**: Restrict credential destinations.
- **Clone**: Add the authorization header.

The interceptor reads token state when each eligible request runs. This local demonstration reports header presence only; production identity requires a real token lifecycle or BFF session architecture.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { from } from 'rxjs';

import { HeaderSession } from '../../http-support';

@Component({
  selector: 'app-prompt-117',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly session = inject(HeaderSession);
  readonly result = signal<unknown>(null);
  load() {
    this.http.get('/api/echo?lesson=117').subscribe((data) => this.result.set(data));
  }
}
```

### Working template

```html
<h2>Scoped authentication header</h2>
<button (click)="session.token.set('classroom-demo-token')">Set demo token</button
><button (click)="session.token.set('')">Clear token</button
><button (click)="load()">Inspect header presence</button>
<pre>{{result() | json}}</pre>
```

## Try it step by step

1. Inspect a request with no demo token.
2. Set the token and repeat.
3. Inspect the interceptor’s same-origin /api restriction.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Sending tokens to arbitrary third-party URLs.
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
