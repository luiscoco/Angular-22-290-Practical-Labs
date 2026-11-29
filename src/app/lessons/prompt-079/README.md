# Prompt 079: App initialization

Load application configuration before bootstrap using provideAppInitializer().

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-079**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The status is initialized before this page is created.

![Application output](../../../../docs/screenshots/prompt-079.png)

## Concepts explained through this application

- **Initializer**: Run before bootstrap finishes.
- **Promise / Observable**: Represent pending startup work.
- **Failure policy**: Decide what blocks application startup.

An application initializer contributes to bootstrap readiness. This workspace initializer resolves a public teaching configuration before any routed example renders.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { from } from 'rxjs';

import { BOOT_STATUS } from '../../course.tokens';

@Component({
  selector: 'app-prompt-079',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly status = BOOT_STATUS;
}
```

### Working template

```html
<h2>Application initialization</h2>
<p>{{status()}}</p>
<p>The application initializer ran before the root was bootstrapped.</p>
```

## Try it step by step

1. Inspect provideAppInitializer in app.config.ts.
2. Reload and observe the preinitialized value.
3. Discuss why async initializers must settle and have deliberate error handling.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Starting async work without returning its Promise or Observable.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/api/core/provideAppInitializer
