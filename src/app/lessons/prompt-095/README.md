# Prompt 095: Nested routes

Build an administration dashboard with child routes.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-095**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Child pages switch inside the retained feature shell.

![Application output](../../../../docs/screenshots/prompt-095.png)

## Concepts explained through this application

- **Parent route**: Render the feature shell.
- **Child routes**: Select a nested view.
- **Nested outlet**: Host the active child.

Children define a routing subtree. The parent shell remains the composition boundary and must import/render a RouterOutlet for its active child.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({ selector: 'course-internal-95-1', template: '<h3>Feature course list</h3>' })
export class CourseList {}
@Component({ selector: 'course-internal-95-2', template: '<h3>Feature settings</h3>' })
export class FeatureSettings {}

@Component({
  selector: 'app-prompt-095',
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
<h2>Nested feature shell</h2>
<nav><a routerLink="courses">Courses</a> | <a routerLink="settings">Settings</a></nav>
<section><router-outlet /></section>
```

## Try it step by step

1. Navigate within the feature.
2. Inspect the retained parent shell.
3. Remove the nested outlet temporarily to diagnose a matched route with no rendered child.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Forgetting the outlet inside the parent shell.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

### Lesson route configuration

```typescript
{ path: "prompt-095", children: [{path:'',redirectTo:'courses',pathMatch:'full'},{path:'courses',loadComponent:()=>import('./lessons/prompt-095/app').then(m=>m.CourseList)},{path:'settings',loadComponent:()=>import('./lessons/prompt-095/app').then(m=>m.FeatureSettings)}] }
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/routing
- https://angular.dev/guide/routing/define-routes
