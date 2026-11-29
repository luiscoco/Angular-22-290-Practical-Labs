# Prompt 257: Shared-element route transitions

Connect matching elements across two routed pages with a unique view-transition-name.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-257**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

A supporting browser animates the shared course element while all browsers navigate successfully.

![Application output](../../../../docs/screenshots/prompt-257.png)

## Concepts explained through this application

- **Shared name**: Match old and new snapshots.
- **Uniqueness**: Name one visible element.
- **Identity**: Keep product naming consistent.

Matching view-transition-name values associate one outgoing and one incoming element. Each document state has only one element with that name; duplicate names would invalidate the transition.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-prompt-257',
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
<h2>Shared-element course transition</h2>
<a routerLink="list">Course list</a> | <a routerLink="details">Course detail</a><router-outlet />
```

## Try it step by step

1. Open the list, then details.
2. Inspect the unique course-art transition name in each route.
3. Repeat with reduced motion and an unsupported browser.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assigning the same transition name to multiple visible elements in one snapshot.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Supporting file: list.ts](list.ts)
- [Supporting file: details.ts](details.ts)

### list.ts

```typescript
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'transition-course-list',
  imports: [RouterLink],
  template:
    '<section><div style="view-transition-name:course-art;background:#e4d7ff;padding:20px;max-width:240px">Angular Signals</div><a routerLink="../details">Open course details</a></section>',
})
export class CourseList {}
```

### details.ts

```typescript
import { Component } from '@angular/core';
@Component({
  selector: 'transition-course-detail',
  template:
    '<section><div style="view-transition-name:course-art;background:#e4d7ff;padding:50px;max-width:600px">Angular Signals</div><p>Detailed course information</p></section>',
})
export class CourseDetail {}
```

### Lesson route configuration

```typescript
{ path: "prompt-257", children:[{path:'list',loadComponent:()=>import('./lessons/prompt-257/list').then(m=>m.CourseList)},{path:'details',loadComponent:()=>import('./lessons/prompt-257/details').then(m=>m.CourseDetail)}] }
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://developer.mozilla.org/en-US/docs/Web/CSS/view-transition-name
- https://angular.dev/guide/routing/route-transition-animations
