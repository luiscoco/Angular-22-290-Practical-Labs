# Prompt 100: Redirects and errors

Implement redirects, 404 pages, and fallback routes.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-100**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The base URL redirects to home and an unknown child displays a feature 404 view.

![Application output](../../../../docs/screenshots/prompt-100.png)

## Concepts explained through this application

- **Redirect**: Send a URL to another route.
- **pathMatch**: Define how much of the path must match.
- **Wildcard**: Handle otherwise unmatched URLs.

An empty-path redirect needs pathMatch full to avoid unintended prefix matches. The final wildcard provides a deliberate feature-level unmatched-route result.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'course-internal-100-1',
  template: '<section><h3>Known home page</h3></section>',
})
export class KnownPage {}
@Component({
  selector: 'course-internal-100-2',
  template:
    '<section role="alert"><h3>Feature page not found</h3><p>The URL did not match a configured child.</p></section>',
})
export class MissingPage {}

@Component({
  selector: 'app-prompt-100',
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
<h2>Redirects and feature 404</h2>
<a routerLink="home">Known page</a> | <a routerLink="not-a-page">Unknown page</a><router-outlet />
```

## Try it step by step

1. Open the base lesson URL and observe its home redirect.
2. Open the unknown path.
3. Inspect why the wildcard belongs last.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Placing the wildcard before more specific routes.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

### Lesson route configuration

```typescript
{ path: "prompt-100", children: [{path:'',redirectTo:'home',pathMatch:'full'},{path:'home',loadComponent:()=>import('./lessons/prompt-100/app').then(m=>m.KnownPage)},{path:'**',loadComponent:()=>import('./lessons/prompt-100/app').then(m=>m.MissingPage)}] }
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/routing
- https://angular.dev/guide/routing/define-routes
