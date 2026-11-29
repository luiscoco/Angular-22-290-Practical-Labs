# Prompt 270: Hydration debugging lab

Reproduce an SSR hydration mismatch, inspect its evidence, and replace premature DOM mutation with an Angular-owned update.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-270**. Run `npm run api` in another terminal for examples that call `/api`.

## Server rendering setup

This lesson embeds the separate server-rendered application. Start it in another terminal:

```powershell
npm run ssr
```

Open the server page directly at **http://localhost:4202/prompt-270**.
See the [SSR setup and route guide](../../../../projects/ssr-lessons/README.md).

## What students should observe

The default SSR view hydrates successfully; the opt-in broken document provides concrete mismatch evidence.

![Application output](../../../../docs/screenshots/prompt-270.png)

## Concepts explained through this application

- **SSR markup**: Preserve the initial structure.
- **Hydration**: Reuse Angular-owned DOM.
- **Render hook**: Defer browser-only updates.

The controlled fixture mutates only an explicitly requested debugging document before Angular hydrates it. The corrected path preserves server/client structure and changes state through Angular afterNextRender.

### Working TypeScript

This is the example component source.

```typescript
import { Component, afterNextRender, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-270',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly message = signal('Server and client agree on this structure');
  constructor() {
    afterNextRender(() => this.message.set('Hydrated safely through Angular state'));
  }
}
```

### Working template

```html
<h2>Hydration structure inspection</h2>
<section id="hydration-target"><p>{{message()}}</p></section>
<p>Use the opt-in breakHydration query only to reproduce the controlled mismatch.</p>
```

[Actual server lesson source](../../../../projects/ssr-lessons/src/app/lessons/prompt-270/app.ts)

## Try it step by step

1. Run the SSR application and inspect the corrected default.
2. Explicitly load the broken URL and inspect its NG05xx hydration evidence.
3. Compare pre-bootstrap mutation with the corrected Angular-owned update and retest the safe URL.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Mutating server-rendered DOM before hydration, so the browser structure no longer matches Angular’s expectation.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/hydration
- https://angular.dev/errors/NG0500
