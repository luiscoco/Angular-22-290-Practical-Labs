# Prompt 109: Route injector cleanup

Evaluate experimental automatic cleanup of route-level injectors.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-109**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Entering creates a route-scoped service and leaving records its destruction.

![Application output](../../../../docs/screenshots/prompt-109.png)

## Concepts explained through this application

- **Cleanup**: Release unused route injectors.
- **Opt-in**: Configure cleanup explicitly.
- **Reuse policy**: Decide what can be destroyed.

withAutoCleanupInjectors enables cleanup and the custom strategy approves destruction for the marked route. A DestroyRef callback proves that its scoped service was actually destroyed; cached handles are reported to protect retained state.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { from } from 'rxjs';

import { LifetimeLog, ScopedRouteService } from '../../routing-support';
@Component({
  selector: 'course-internal-109-1',
  template: '<section><h3>Scoped route service active</h3></section>',
})
export class ScopedFeature {
  readonly service = inject(ScopedRouteService);
}
@Component({ selector: 'course-internal-109-2', template: '<p>Outside the scoped route.</p>' })
export class OutsideFeature {}

@Component({
  selector: 'app-prompt-109',
  standalone: true,
  imports: [RouterLink, RouterOutlet, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly log = inject(LifetimeLog);
}
```

### Working template

```html
<h2>Route injector cleanup</h2>
<a routerLink="feature">Enter scoped feature</a> | <a routerLink="outside">Leave scoped feature</a
><router-outlet />
<pre>{{log.events() | json}}</pre>
```

## Try it step by step

1. Enter the scoped feature.
2. Leave it and inspect the destruction log.
3. Compare with the deliberately retained handle in prompt 107.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Ignoring cached handles when enabling injector cleanup.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

### Lesson route configuration

```typescript
{ path: "prompt-109", children:[{path:'feature',providers:[ScopedRouteService],data:{cleanup:true},loadComponent:()=>import('./lessons/prompt-109/app').then(m=>m.ScopedFeature)},{path:'outside',loadComponent:()=>import('./lessons/prompt-109/app').then(m=>m.OutsideFeature)}] }
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/api/router/withAutoCleanupInjectors
