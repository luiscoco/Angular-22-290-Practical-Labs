# Prompt 076: Factory providers

Implement useFactory, useValue, useClass, and useExisting.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-076**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The factory resolves /api/products from the supplied environment value.

![Application output](../../../../docs/screenshots/prompt-076.png)

## Concepts explained through this application

- **Factory provider**: Compute a dependency value.
- **inject()**: Read another registered dependency.
- **Configuration**: Keep runtime construction explicit.

A provider factory runs in an injection context and resolves its declared construction dependencies. The feature receives the derived value without reproducing provider logic.

### Working TypeScript

This is the example component source.

```typescript
import { Component, InjectionToken, inject } from '@angular/core';

const ENV = new InjectionToken<{ apiUrl: string }>('ENV');
const API_URL = new InjectionToken<string>('API_URL');

@Component({
  selector: 'app-prompt-076',
  standalone: true,
  imports: [],
  providers: [
    { provide: ENV, useValue: { apiUrl: '/api' } },
    { provide: API_URL, useFactory: () => inject(ENV).apiUrl + '/products' },
  ],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly endpoint = inject(API_URL);
}
```

### Working template

```html
<h2>Factory-derived provider</h2>
<p>Resolved endpoint: {{endpoint}}</p>
```

## Try it step by step

1. Inspect the base configuration and factory.
2. Change apiUrl.
3. Observe that the consumer depends on the derived token.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Constructing a dependency outside the provider factory context.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/di/defining-dependency-providers
- https://angular.dev/guide/di/dependency-injection-context
