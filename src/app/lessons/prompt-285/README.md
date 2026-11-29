# Prompt 285: SSR request isolation

Prove request-scoped state isolation with concurrent requests carrying different classroom tenant headers.

## Run

From the workspace root, run `npm ci` then `npm start`. Open http://localhost:4200/prompt-285.

Start `npm run ssr` in another terminal. The direct server URL is http://localhost:4202/prompt-285. Inspect the initial document response for server-only request data.

## Expected behavior

Each server document has its own tenant value; no mutable module singleton stores request data.

![Application output](../../../../docs/screenshots/prompt-285.png)

## Concepts explained

- Provider ownership
- Request isolation
- Concurrent verification

## Try it step by step

1. Send a request with X-Classroom-Tenant: alpha.
2. Concurrently send beta.
3. Verify neither HTTP response contains the other tenant and inspect component-level provider ownership.

## How the code works

The request tenant service is provided on the component, so each rendered request creates its own service instance. No mutable module singleton stores tenant data. Concurrent tests send alpha and beta headers and inspect both document bodies independently. This untrusted demonstration header is not an authentication mechanism.

## Working TypeScript

```typescript
import { Component, Injectable, REQUEST, inject } from '@angular/core';
@Injectable()
class RequestTenant {
  private readonly request = inject(REQUEST);
  readonly tenant = this.request?.headers.get('X-Classroom-Tenant')?.slice(0, 40) ?? 'public';
}
@Component({
  selector: 'app-prompt-285',
  imports: [],
  providers: [RequestTenant],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly state = inject(RequestTenant);
}
```

## Working template

```html
<h2>Isolated request state</h2>
<p>Classroom tenant: {{ state.tenant }}</p>
<p>
  This untrusted teaching header is not authentication. Compare concurrent HTTP responses using the
  included browser request tests.
</p>
```

## Verify and experiment

Run `npm run build:all` for production compilation. Run `npm test -- --watch=false` for unit tests and `npm run test:e2e -- tests/extension-271-290.spec.ts` for the extension workflows. The application starts the ordinary development server; Playwright starts any additional configured servers.

Change one behavior, predict the result, and repeat the observation steps. Examples explicitly labeled local demonstrate framework behavior without pretending to call a production service.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Actual SSR component](../../../../projects/ssr-lessons/src/app/lessons/prompt-285/app.ts)

## Primary reference

https://angular.dev/guide/ssr
