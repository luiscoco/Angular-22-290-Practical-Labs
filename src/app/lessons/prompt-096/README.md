# Prompt 096: Lazy components

Load feature components on demand using loadComponent().

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-096**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Opening details downloads its component module and renders it in the child outlet.

![Application output](../../../../docs/screenshots/prompt-096.png)

## Concepts explained through this application

- **Lazy component**: Load a view on demand.
- **Dynamic import**: Create a separate code chunk.
- **Export selection**: Resolve the component class.

loadComponent returns a dynamic import Promise resolving a standalone component. Its code becomes a lazy route boundary when it is not imported eagerly elsewhere.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-prompt-096',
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
<h2>Lazy standalone route component</h2>
<a routerLink="details">Load the detail route</a><router-outlet />
```

## Try it step by step

1. Inspect Network before following the link.
2. Open the detail route.
3. Find the separate details chunk in a production build.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Importing the same heavy feature eagerly elsewhere.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Supporting file: details.ts](details.ts)

### details.ts

```typescript
import { Component } from '@angular/core';
@Component({
  template:
    '<section><h3>Lazy details loaded</h3><p>This component lives in its own source module.</p></section>',
})
export class LazyDetails {}
```

### Lesson route configuration

```typescript
{ path: "prompt-096", children: [{path:'details',loadComponent:()=>import('./lessons/prompt-096/details').then(m=>m.LazyDetails)}] }
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/routing
- https://angular.dev/guide/routing/define-routes
