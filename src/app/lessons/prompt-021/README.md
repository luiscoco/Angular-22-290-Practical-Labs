# Prompt 021: Standalone components

Build a reusable product card with its own template and styles.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-021**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The parent renders its imported Welcome child.

![Application output](../../../../docs/screenshots/prompt-021.png)

## Concepts explained through this application

- **Standalone**: Import a component directly.
- **Inputs**: Require parent-provided data.
- **Component styles**: Keep presentation with the view.

A standalone parent lists the template dependencies it uses. No NgModule declaration is required for either component.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'course-welcome',
  template: '<p>A standalone child renders through an explicit import.</p>',
})
class Welcome {}

@Component({
  selector: 'app-prompt-021',
  standalone: true,
  imports: [Welcome],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
```

### Working template

```html
<h2>Standalone composition</h2>
<course-welcome />
```

## Try it step by step

1. Inspect the parent imports array.
2. Remove Welcome temporarily and build to see the missing-dependency error.
3. Restore the import and observe the child.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Forgetting the parent component import.
- Omitting a required input.
- Passing a string to a required numeric input.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/components
- https://angular.dev/guide/components/styling
