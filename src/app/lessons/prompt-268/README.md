# Prompt 268: Router tree debugging lab

Inspect the active router tree and diagnose a nested route that matches but renders no child view.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-268**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The router tree exposes the matched child and restoring the outlet makes it visible.

![Application output](../../../../docs/screenshots/prompt-268.png)

## Concepts explained through this application

- **Matched route**: Confirm configuration.
- **Nested outlet**: Supply a rendering location.
- **Shell import**: Enable RouterOutlet.

Recognition and rendering are separate router responsibilities. The active snapshot proves matching succeeded; the absent parent outlet prevents activation into a visible host.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';
import { map } from 'rxjs';

@Component({
  selector: 'app-prompt-268',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly outlet = signal(false);
  private readonly route = inject(ActivatedRoute);
  readonly tree = signal('Navigate to child first');
  inspect() {
    this.tree.set(
      JSON.stringify(
        this.route.snapshot.children.map((child) => ({
          path: child.routeConfig?.path,
          url: child.url.map((segment) => segment.path),
        })),
        null,
        2,
      ),
    );
  }
}
```

### Working template

```html
<h2>Matched route with a missing outlet</h2>
<a routerLink="child">Match child route</a
><button (click)="inspect()">Inspect active child snapshot</button
><button (click)="outlet.set(true)">Restore missing router outlet</button>
<pre>{{tree()}}</pre>
@if(outlet()){<router-outlet />}@else{
<p>The intentional parent bug omits the child outlet.</p>
}
```

## Try it step by step

1. Match the child route and inspect the snapshot.
2. Observe that a matched route still needs an outlet.
3. Restore the outlet and verify the child view appears.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Defining a child route but omitting RouterOutlet from its parent shell.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Supporting file: child.ts](child.ts)

### child.ts

```typescript
import { Component } from '@angular/core';
@Component({
  selector: 'router-debug-child',
  template: '<section><h3>Child route now renders</h3></section>',
})
export class DebugChild {}
```

### Lesson route configuration

```typescript
{ path: "prompt-268", children:[{path:'child',loadComponent:()=>import('./lessons/prompt-268/child').then(m=>m.DebugChild)}] }
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/tools/devtools
- https://angular.dev/guide/routing/show-routes-with-outlets
