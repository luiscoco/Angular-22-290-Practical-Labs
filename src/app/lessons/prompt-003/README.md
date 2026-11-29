# Prompt 003: Project structure

Explain and implement a scalable Angular folder structure with core, shared, and features.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-003**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

A shared badge and a service-backed list render; Add updates the list through the injected service.

![Application output](../../../../docs/screenshots/prompt-003.png)

## Concepts explained through this application

- **Core**: Application-wide infrastructure.
- **Shared**: Reusable UI building blocks.
- **Features**: Code grouped by business area.

The feature component coordinates the page. CourseStore owns shared data access/state. CourseBadge is reusable presentation. The imports show each responsibility explicitly rather than a folder tree with no working dependency flow.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject } from '@angular/core';
import { from } from 'rxjs';

import { CourseStore } from './core/course.store';
import { CourseBadge } from './shared/course-badge';

@Component({
  selector: 'app-prompt-003',
  standalone: true,
  imports: [CourseBadge],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly store = inject(CourseStore);
}
```

### Working template

```html
<h2>Feature / shared / core structure</h2>
<course-badge />
<ul>
  @for (course of store.courses(); track course.id) {
  <li>{{ course.title }}</li>
  }
</ul>
<button (click)="store.add()">Add a course through the core service</button>
```

## Try it step by step

1. Inspect app.ts, core/course.store.ts and shared/course-badge.ts.
2. Add a course and observe the feature list update.
3. Rename the shared badge text and see the reusable component update.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Creating one huge global components or services folder.
- Importing feature-specific code into shared UI.
- Adding unnecessary layers to a very small application.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Supporting file: core/course.store.ts](core/course.store.ts)
- [Supporting file: shared/course-badge.ts](shared/course-badge.ts)

### core/course.store.ts

```typescript
import { Injectable, signal } from '@angular/core';
@Injectable({ providedIn: 'root' })
export class CourseStore {
  readonly courses = signal([{ id: 1, title: 'Angular fundamentals' }]);
  add() {
    this.courses.update((xs) => [...xs, { id: xs.length + 1, title: 'New course' }]);
  }
}
```

### shared/course-badge.ts

```typescript
import { Component } from '@angular/core';
@Component({ selector: 'course-badge', template: '<strong>Shared learning UI</strong>' })
export class CourseBadge {}
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/style-guide
- https://angular.dev/guide/routing/define-routes
