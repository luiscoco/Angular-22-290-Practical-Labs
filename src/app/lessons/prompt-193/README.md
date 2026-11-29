# Prompt 193: Code splitting

Analyze JavaScript bundles and implement lazy feature loading.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-193**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Navigation loads a feature module that is absent from the initial eager graph.

![Application output](../../../../docs/screenshots/prompt-193.png)

## Concepts explained through this application

- **Dynamic import**: Split code.
- **Lazy route**: Load a feature.
- **Measurement**: Inspect actual output.

The child route uses loadComponent with a dynamic import. The parent is itself a separate lesson chunk, so this example demonstrates nested lazy boundaries rather than only a diagram.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-prompt-193',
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
<h2>Inspect a real lazy feature boundary</h2>
<a routerLink="feature">Navigate to the lazy feature</a><router-outlet />
<p>Run ng build --stats-json and inspect initial versus feature chunks.</p>
```

## Try it step by step

1. Inspect Network before following the link.
2. Activate the lazy feature.
3. Run a stats build and locate its code boundary.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Calling a feature lazy without inspecting its eager dependency graph.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Supporting file: feature.ts](feature.ts)

### feature.ts

```typescript
import { Component } from '@angular/core';
@Component({
  selector: 'split-feature',
  template: '<section><h3>Separately bundled feature activated</h3></section>',
})
export class DeferredChild {}
```

### Lesson route configuration

```typescript
{ path: "prompt-193", children:[{path:'feature',loadComponent:()=>import('./lessons/prompt-193/feature').then(m=>m.DeferredChild)}] }
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/best-practices/runtime-performance
- https://angular.dev/guide/templates/defer
