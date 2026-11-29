# Prompt 009: Angular workspaces

Create a workspace containing two applications and a shared library.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-009**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Both consumers display the same library component while passing their own input values.

![Application output](../../../../docs/screenshots/prompt-009.png)

## Concepts explained through this application

- **Workspace**: One root configuration for projects.
- **Application**: An independently built browser app.
- **Library**: Reusable code exported through a public API.

The badge is defined once in a workspace library and consumed by two application entry points. The local development import points at the shared source; prompts 261–265 teach the separate packed-package consumer workflow.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { from } from 'rxjs';

import { CourseUiBadge } from '../../../../projects/ui-kit/src/public-api';

@Component({
  selector: 'app-prompt-009',
  standalone: true,
  imports: [CourseUiBadge],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly label = signal('Customer app');
}
```

### Working template

```html
<h2>Shared workspace library</h2>
<course-ui-badge [label]="label()" /><button (click)="label.set('Admin app')">
  Change consumer input
</button>
```

## Try it step by step

1. Inspect projects/ui-kit and the shared badge public export.
2. Run npm run ng -- build ui-kit.
3. Run the secondary consumer with npm run admin and compare its use of the same badge.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Serving both applications on the same port.
- Importing library internals instead of the public API.
- Forgetting to rebuild the library after changes.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/tools/libraries/creating-libraries
- https://angular.dev/tools/libraries/using-libraries
