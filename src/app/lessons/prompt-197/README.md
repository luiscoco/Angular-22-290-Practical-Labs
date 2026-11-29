# Prompt 197: Signal performance

Identify redundant computations using Angular DevTools.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-197**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Renaming reuses the cached sort while a score update invalidates it.

![Application output](../../../../docs/screenshots/prompt-197.png)

## Concepts explained through this application

- **Computed**: Cache derivations.
- **Dependencies**: Control invalidation.
- **Equality**: Compare meaningful changes.

The computed depends on scores, not heading. A plain counter is deliberate diagnostic instrumentation, read after the derivation; production derived functions should ordinarily remain pure.

### Working TypeScript

This is the example component source.

```typescript
import { Component, computed, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-prompt-197',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly heading = signal('Scores');
  readonly scores = signal([3, 1, 2], { debugName: 'scores' });
  calculations = 0;
  readonly sorted = computed(
    () => {
      this.calculations++;
      return [...this.scores()].sort((a, b) => a - b);
    },
    { debugName: 'sorted scores' },
  );
  rename() {
    this.heading.set('Latest scores');
  }
  add() {
    this.scores.update((values) => [...values, values.length + 1]);
  }
}
```

### Working template

```html
<h2>{{heading()}}</h2>
<button (click)="rename()">Rename heading only</button><button (click)="add()">Add a score</button>
<p>Sorted: {{sorted() | json}}</p>
<p>Instrumented computations: {{calculations}}</p>
```

## Try it step by step

1. Observe the first computed read.
2. Rename the unrelated heading.
3. Add a score and compare invalidation in the Signal Graph.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Reading unrelated signals inside an expensive computation.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/best-practices/runtime-performance
- https://angular.dev/guide/templates/defer
