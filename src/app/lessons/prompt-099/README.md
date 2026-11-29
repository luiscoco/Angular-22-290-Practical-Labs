# Prompt 099: Route resolvers

Load route data before rendering a product details page.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-099**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The child receives course data before its first render.

![Application output](../../../../docs/screenshots/prompt-099.png)

## Concepts explained through this application

- **Resolver**: Obtain data before route activation.
- **Route snapshot**: Read the requested id.
- **Observable**: Let the router await retrieval.

The resolver returns a finite Observable to the router. Activation waits for its resolved value, which is then available through route data.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'course-internal-99-1',
  template: '<section><h3>Resolved before activation</h3><pre>{{course | json}}</pre></section>',
  imports: [JsonPipe],
})
export class ResolvedCourse {
  readonly course = inject(ActivatedRoute).snapshot.data['course'];
}

@Component({
  selector: 'app-prompt-099',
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
<h2>Resolver-controlled activation</h2>
<a routerLink="course/signals">Resolve Signals course</a><router-outlet />
```

## Try it step by step

1. Start the local API.
2. Follow the course link and inspect its request.
3. Compare resolver-owned navigation waiting with a component-owned loading view.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming a resolver failure activates the page normally.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

### Lesson route configuration

```typescript
{ path: "prompt-099", children: [{path:'course/:id',resolve:{course:courseResolver},loadComponent:()=>import('./lessons/prompt-099/app').then(m=>m.ResolvedCourse)}] }
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/routing
- https://angular.dev/guide/routing/define-routes
