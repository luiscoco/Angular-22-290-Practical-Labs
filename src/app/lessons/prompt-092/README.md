# Prompt 092: Navigation

Implement RouterLink, RouterLinkActive, and RouterOutlet.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-092**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Both navigation styles update the real URL and the tab derived from its query parameter.

![Application output](../../../../docs/screenshots/prompt-092.png)

## Concepts explained through this application

- **RouterLink**: Create client-side navigation.
- **Active link**: Style the selected destination.
- **Outlet**: Render the current route view.

RouterLink provides native link semantics. Router.navigate lets an application action choose a route programmatically. Both go through the same router state.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

@Component({
  selector: 'app-prompt-092',
  standalone: true,
  imports: [RouterLink],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly router = inject(Router);
  readonly tab = toSignal(
    inject(ActivatedRoute).queryParamMap.pipe(map((p) => p.get('tab') ?? 'overview')),
    { initialValue: 'overview' },
  );
  navigate() {
    this.router.navigate(['/prompt-092'], { queryParams: { tab: 'lessons' } });
  }
}
```

### Working template

```html
<h2>Declarative and imperative navigation</h2>
<a routerLink="/prompt-092" [queryParams]="{tab:'overview'}">Overview link</a
><button (click)="navigate()">Navigate to lessons</button>
<p>Current tab: {{tab()}}</p>
```

## Try it step by step

1. Use the declarative link.
2. Use the Router.navigate button.
3. Inspect the query parameter and browser history.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using a normal href when client-side Router navigation is intended.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/routing
- https://angular.dev/guide/routing/define-routes
