# Prompt 098: Route guards

Protect routes using functional CanActivateFn guards.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-098**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Signed-out access redirects to the lesson; signed-in access activates its protected child.

![Application output](../../../../docs/screenshots/prompt-098.png)

## Concepts explained through this application

- **Guard**: Decide whether navigation can proceed.
- **UrlTree**: Return a router redirect.
- **Server authorization**: Enforce actual data access separately.

The guard controls navigation and returns a redirect when access is denied. This client-side flag is a teaching aid; server authorization is demonstrated separately in security lessons.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { from } from 'rxjs';

import { RoutingSession } from '../../routing-support';
@Component({
  selector: 'course-internal-98-1',
  template: '<section><h3>Protected course view</h3></section>',
})
export class PrivateCourse {}

@Component({
  selector: 'app-prompt-098',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly auth = inject(RoutingSession);
}
```

### Working template

```html
<h2>Guarded child route</h2>
<button (click)="auth.signedIn.set(!auth.signedIn())">Signed in: {{auth.signedIn()}}</button
><a routerLink="private">Open protected course</a><router-outlet />
```

## Try it step by step

1. Open the protected route while signed out.
2. Sign in through the local demonstration flag and try again.
3. Inspect the guard’s returned UrlTree rather than an imperative navigation side effect.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Treating a client-side guard as backend authorization.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

### Lesson route configuration

```typescript
{ path: "prompt-098", children: [{path:'private',canActivate:[courseGuard],loadComponent:()=>import('./lessons/prompt-098/app').then(m=>m.PrivateCourse)}] }
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/routing/route-guards
