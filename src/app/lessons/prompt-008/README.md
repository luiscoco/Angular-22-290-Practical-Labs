# Prompt 008: Development workflow

Demonstrate hot module replacement, source maps, debugging, and Angular DevTools.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-008**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Clicks update the counter and a source edit appears through the live development server.

![Application output](../../../../docs/screenshots/prompt-008.png)

## Concepts explained through this application

- **HMR**: Update supported edits without full reload.
- **Source maps**: Map JavaScript back to source.
- **Angular DevTools**: Inspect components and reactive state.

The dev-server watches real source changes and provides fast feedback. A template edit may be hot-replaced; a broader source change can require rebuilding or reloading. A production build remains a separate verification step.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-008',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly count = signal(0);
  readonly increment = (n: number) => n + 1;
}
```

### Working template

```html
<h2>Development feedback loop</h2>
<button (click)="count.update(increment)">Count: {{ count() }}</button>
<p class="message">Edit this template while ng serve is running.</p>
```

## Try it step by step

1. Start npm start and click the counter.
2. Edit app.html and observe the development refresh or hot update.
3. Inspect an intentional template error in the terminal and browser, then fix it.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Expecting every code edit to preserve application state.
- Debugging only minified production output.
- Confusing browser Sources with Angular DevTools.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/tools/cli/serve
- https://angular.dev/tools/devtools
