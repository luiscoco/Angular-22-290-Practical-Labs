# Prompt 203: Content Security Policy

Configure CSP and Trusted Types for an Angular application.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-203**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The production server responds with a real CSP and per-document nonce; the app still renders.

![Application output](../../../../docs/screenshots/prompt-203.png)

## Concepts explained through this application

- **CSP**: Restrict resource execution.
- **Nonce**: Authorize intended inline styles.
- **Trusted Types**: Protect DOM sinks.

A server-generated unpredictable nonce authorizes Angular-inserted component styles. Trusted Types restrict script sinks in supporting browsers. The actual server source lives in tools/secure-server.mjs.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-prompt-203',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly policy =
    "default-src 'self'; script-src 'self'; style-src 'self' 'nonce-<per-response-nonce>'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; require-trusted-types-for 'script'; trusted-types angular angular#bundler;";
}
```

### Working template

```html
<h2>Inspect a CSP-protected production build</h2>
<p>
  The development server permits tooling. Run the dedicated production server to inspect actual
  response headers and nonce propagation.
</p>
<pre>{{policy}}</pre>
```

## Try it step by step

1. Build the CSR application.
2. Run npm run serve:secure.
3. Inspect response headers, app-root nonce and Console for policy violations.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Shipping the literal placeholder or reusing a fixed nonce.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Supporting file: security-notes.md](security-notes.md)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/best-practices/security
