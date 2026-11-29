# Prompt 010: Angular build system

Compare development and production builds using Angular's modern esbuild-based tooling.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-010**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

A production build emits hashed assets and lazy lesson chunks while enforcing the configured size budgets.

![Application output](../../../../docs/screenshots/prompt-010.png)

## Concepts explained through this application

- **Application builder**: Uses esbuild for application builds.
- **Dev server**: Uses Vite internally.
- **Bundle budget**: Warn or fail when output grows too large.

The CLI production target optimizes and bundles application code. Per-prompt lazy routes create inspectable code-splitting boundaries. The displayed environment verifies that the production file replacement participates in the same build.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { from } from 'rxjs';

import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-prompt-010',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly mode = environment.name;
}
```

### Working template

```html
<h2>Production build output</h2>
<p>Environment: {{ mode }}</p>
<p>Inspect hashed assets, chunks and budgets after building.</p>
```

## Try it step by step

1. Run npm run build.
2. Inspect angular.json production budgets and outputHashing.
3. Run npm run ng -- build --stats-json and compare initial and lazy chunks.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Deploying the ng serve development server.
- Assuming every build outputs the same folder structure.
- Comparing compressed estimates with raw bundle sizes.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/tools/cli/build-system-migration
- https://angular.dev/tools/cli/build
