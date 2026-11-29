# Prompt 254: Router error fallbacks

Enable router error boundaries and render an errorComponent while preserving the surrounding application shell.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-254**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

A broken child renders its configured fallback and does not remove the application navigation.

![Application output](../../../../docs/screenshots/prompt-254.png)

## Concepts explained through this application

- **Router feature**: Enable outlet boundaries.
- **errorComponent**: Choose a fallback.
- **Shell**: Preserve healthy surrounding UI.

withErrorBoundaries enables preview router fallback handling. The child route declares an errorComponent, so a rendering failure replaces that route view while its parent remains mounted.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-prompt-254',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
```

### Working template

```html
<h2>Router error fallback</h2>
<p>The surrounding studio shell remains available.</p>
<a routerLink="broken">Activate controlled broken route</a><router-outlet />
```

## Try it step by step

1. Activate the broken child route.
2. Inspect its route-specific fallback.
3. Navigate to another lesson using the intact studio shell.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Setting errorComponent but forgetting to enable router error boundaries.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

### Lesson route configuration

```typescript
{ path: "prompt-254", children:[{path:'broken',component:BrokenRoute,errorComponent:RouteFallback}] }
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/api/router/withErrorBoundaries
- https://angular.dev/guide/routing/error-boundaries
