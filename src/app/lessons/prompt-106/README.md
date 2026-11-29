# Prompt 106: Named outlets

Implement auxiliary routes for a contextual side panel.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-106**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Help opens and closes independently of the main lesson content.

![Application output](../../../../docs/screenshots/prompt-106.png)

## Concepts explained through this application

- **Named outlet**: Render an auxiliary view.
- **Outlet map**: Address separate view regions.
- **Null outlet**: Close an auxiliary route.

A named RouterOutlet renders an auxiliary routing branch. Outlet commands open or clear that branch while retaining the primary view.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'course-internal-106-1',
  template:
    '<section><h3>Auxiliary help panel</h3><p>This view has its own named route outlet.</p></section>',
})
export class HelpPanel {}

@Component({
  selector: 'app-prompt-106',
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
<h2>Auxiliary route outlet</h2>
<a [routerLink]="[{outlets:{help:['help']}}]">Open help</a> |
<a [routerLink]="[{outlets:{help:null}}]">Close help</a>
<p>The main lesson stays visible.</p>
<router-outlet name="help" />
```

## Try it step by step

1. Open the help panel.
2. Inspect the auxiliary route syntax in the URL.
3. Close the named outlet without leaving the main lesson.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Mismatching the configured and rendered outlet names.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

### Lesson route configuration

```typescript
{ path: "prompt-106", children:[{path:'help',outlet:'help',loadComponent:()=>import('./lessons/prompt-106/app').then(m=>m.HelpPanel)}] }
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/routing
- https://angular.dev/guide/routing/define-routes
