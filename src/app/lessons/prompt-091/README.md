# Prompt 091: Router setup

Create a multi-page application using provideRouter().

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-091**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Home and About render different child views under the same lesson shell.

![Application output](../../../../docs/screenshots/prompt-091.png)

## Concepts explained through this application

- **Routes**: Map URL paths to views.
- **provideRouter()**: Configure application routing.
- **RouterOutlet**: Host the activated view.

The root router config selects a component for each path. A nested RouterOutlet renders the matching child beneath the shell while the parent remains mounted.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'course-internal-91-1',
  template: '<section><h3>Course home</h3></section>',
})
export class HomePage {}
@Component({
  selector: 'course-internal-91-2',
  template: '<section><h3>About this course</h3></section>',
})
export class AboutPage {}

@Component({
  selector: 'app-prompt-091',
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
<h2>Router configuration and outlet</h2>
<a routerLink="home">Home</a> | <a routerLink="about">About</a><router-outlet />
```

## Try it step by step

1. Open Home and About.
2. Inspect the actual URL change.
3. Follow the route definitions in app.routes.ts to the named outlet.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Configuring routes without a matching outlet.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

### Lesson route configuration

```typescript
{ path: "prompt-091", children: [{path:'',redirectTo:'home',pathMatch:'full'},{path:'home',loadComponent:()=>import('./lessons/prompt-091/app').then(m=>m.HomePage)},{path:'about',loadComponent:()=>import('./lessons/prompt-091/app').then(m=>m.AboutPage)}] }
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/routing
- https://angular.dev/guide/routing/define-routes
