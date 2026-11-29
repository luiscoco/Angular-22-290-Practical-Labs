# Prompt 074: Injection tokens

Configure API endpoints through a typed InjectionToken.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-074**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The component receives and displays its configured API URL and feature flag.

![Application output](../../../../docs/screenshots/prompt-074.png)

## Concepts explained through this application

- **InjectionToken**: Runtime key for a typed value.
- **useValue**: Register a concrete value.
- **Identity**: Reuse the exact token object.

InjectionToken creates a runtime key for nonclass data. Its generic parameter supplies compile-time safety while the provider supplies the actual value.

### Working TypeScript

This is the example component source.

```typescript
import { Component, InjectionToken, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';

interface Configuration {
  apiUrl: string;
  featureEnabled: boolean;
}
const CONFIG = new InjectionToken<Configuration>('CONFIG');

@Component({
  selector: 'app-prompt-074',
  standalone: true,
  imports: [JsonPipe],
  providers: [{ provide: CONFIG, useValue: { apiUrl: '/api', featureEnabled: true } }],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly config = inject(CONFIG);
}
```

### Working template

```html
<h2>Typed configuration token</h2>
<pre>{{config | json}}</pre>
```

## Try it step by step

1. Inspect the token’s generic contract.
2. Change the provider value.
3. Explain why the interface alone cannot identify a runtime dependency.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Creating a new token with the same description and expecting equal identity.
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
