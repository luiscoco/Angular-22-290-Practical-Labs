# Prompt 097: Lazy route groups

Implement lazy feature routing using loadChildren().

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-097**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The feature route configuration loads on demand and activates its home component.

![Application output](../../../../docs/screenshots/prompt-097.png)

## Concepts explained through this application

- **Lazy route group**: Load a feature route configuration.
- **Feature routes**: Keep related paths together.
- **Boundary**: Split a feature from initial navigation.

loadChildren can load a standalone Routes array. The feature module owns its child paths without requiring a feature NgModule.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-prompt-097',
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
<h2>Lazy feature route group</h2>
<a routerLink="feature">Load feature routes</a><router-outlet />
```

## Try it step by step

1. Inspect the dynamic loadChildren import.
2. Open the feature.
3. Compare loading one component with loading a route configuration.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Returning a component from loadChildren instead of routes or a supported route module.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Supporting file: feature.routes.ts](feature.routes.ts)

### feature.routes.ts

```typescript
import { Component } from '@angular/core';
import { Routes } from '@angular/router';
@Component({ template: '<section><h3>Lazy route group loaded</h3></section>' })
class FeatureHome {}
export const FEATURE_ROUTES: Routes = [{ path: '', component: FeatureHome }];
```

### Lesson route configuration

```typescript
{ path: "prompt-097", children: [{path:'feature',loadChildren:()=>import('./lessons/prompt-097/feature.routes').then(m=>m.FEATURE_ROUTES)}] }
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/routing
- https://angular.dev/guide/routing/define-routes
