# Prompt 004: Application bootstrap

Configure bootstrapApplication, ApplicationConfig, and application-level providers.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-004**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The heading matches the application-level bootstrap provider.

![Application output](../../../../docs/screenshots/prompt-004.png)

## Concepts explained through this application

- **Entry point**: main.ts starts the application.
- **Root component**: App renders the initial view.
- **App configuration**: Register shared service providers.

bootstrapApplication receives the application configuration. The configuration registers an InjectionToken value, and inject(COURSE_TITLE) resolves that value without the feature constructing its own configuration.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject } from '@angular/core';
import { from } from 'rxjs';

import { COURSE_TITLE } from '../../course.tokens';

@Component({
  selector: 'app-prompt-004',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly title = inject(COURSE_TITLE);
}
```

### Working template

```html
<h2>{{ title }}</h2>
<p>This title comes from the bootstrap provider.</p>
```

## Try it step by step

1. Find COURSE_TITLE in src/app/course.tokens.ts.
2. Find its useValue provider in app.config.ts.
3. Change the provider value, reload and check this heading.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Omitting appConfig from bootstrapApplication.
- Confusing template imports with application providers.
- Using a root selector that does not match the HTML host.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/api/platform-browser/bootstrapApplication
- https://angular.dev/api/core/ApplicationConfig
