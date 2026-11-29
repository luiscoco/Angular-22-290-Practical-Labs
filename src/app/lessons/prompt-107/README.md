# Prompt 107: Route reuse

Cache selected routes using RouteReuseStrategy and safely dispose of retained components.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-107**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The cached draft survives leaving and re-entering its child route.

![Application output](../../../../docs/screenshots/prompt-107.png)

## Concepts explained through this application

- **Handle**: Retain a detached routed view.
- **Cache key**: Include path and parameter identity.
- **Disposal**: Destroy an evicted handle.

The strategy detaches only a deliberately marked child route and stores one handle. Reattachment preserves its component and input state. This is different from recreating a component and restoring serialized data.

### Working TypeScript

This is the example component source.

```typescript
import { Component, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'course-internal-107-1',
  template:
    '<section><h3>Cached draft</h3><input aria-label="Cached draft" [ngModel]="draft()" (ngModelChange)="draft.set($event)"/></section>',
  imports: [FormsModule],
})
export class CachedDraft {
  readonly draft = signal('');
}
@Component({
  selector: 'course-internal-107-2',
  template: '<section><h3>Another child route</h3></section>',
})
export class OtherPage {}

@Component({
  selector: 'app-prompt-107',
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
<h2>Cached route state</h2>
<a routerLink="cached">Cached draft</a> | <a routerLink="other">Other page</a><router-outlet />
```

## Try it step by step

1. Type into Cached draft.
2. Open Other page and return.
3. Inspect the bounded RouteReuseStrategy in routing-support.ts.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Keeping unlimited handles or overwriting them without disposal.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

### Lesson route configuration

```typescript
{ path: "prompt-107", children:[{path:'cached',data:{reuse:true},loadComponent:()=>import('./lessons/prompt-107/app').then(m=>m.CachedDraft)},{path:'other',loadComponent:()=>import('./lessons/prompt-107/app').then(m=>m.OtherPage)}] }
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/api/router/RouteReuseStrategy
- https://angular.dev/api/router/destroyDetachedRouteHandle
