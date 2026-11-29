# Prompt 269: Signal dependency debugging lab

Find a missing reactive dependency, replace untracked access where inappropriate, and verify recomputation.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-269**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The deliberately broken value remains cached while the corrected computed follows every source update.

![Application output](../../../../docs/screenshots/prompt-269.png)

## Concepts explained through this application

- **Dependency edge**: Track relevant reads.
- **untracked**: Suppress a read deliberately.
- **Debug graph**: Explain invalidation.

untracked deliberately suppresses dependency collection. It is appropriate for incidental reads, but using it for a required source leaves a computed cached without the dependency that should invalidate it.

### Working TypeScript

This is the example component source.

```typescript
import { Component, computed, signal, untracked } from '@angular/core';

@Component({
  selector: 'app-prompt-269',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly count = signal(1);
  readonly broken = computed(() => untracked(this.count) * 2);
  readonly fixed = computed(() => this.count() * 2);
  readonly increment = (n: number) => n + 1;
}
```

### Working template

```html
<h2>Missing Signal dependency</h2>
<button (click)="count.update(increment)">Count: {{count()}}</button>
<p>Broken untracked derivation: {{broken()}}</p>
<p>Correct tracked derivation: {{fixed()}}</p>
```

## Try it step by step

1. Read the initial values.
2. Increment the source several times.
3. Inspect the Signal dependency graph and remove inappropriate untracked use.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using untracked for data that the computed result should react to.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/tools/devtools/signals
- https://angular.dev/guide/signals#reading-without-tracking-dependencies
