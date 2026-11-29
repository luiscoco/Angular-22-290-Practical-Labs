# Prompt 151: Local state

Manage component state with writable and computed Signals.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-151**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The remaining count follows local checkbox state.

![Application output](../../../../docs/screenshots/prompt-151.png)

## Concepts explained through this application

- **Writable state**: Store user choices.
- **Computed state**: Derive values.
- **Action**: Make updates explicit.

Writable Signals hold local state; computed derives a selector. The component lifetime is the intended ownership boundary, so this example does not need a global store.

### Working TypeScript

This is the example component source.

```typescript
import { Component, computed, signal } from '@angular/core';
import { filter, map } from 'rxjs';

@Component({
  selector: 'app-prompt-151',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly tasks = signal([
    { id: 1, title: 'Read lesson', done: false },
    { id: 2, title: 'Try example', done: true },
  ]);
  readonly incomplete = computed(() => this.tasks().filter((task) => !task.done));
  toggle(id: number) {
    this.tasks.update((tasks) =>
      tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
    );
  }
}
```

### Working template

```html
<h2>Component-owned task state</h2>
@for(task of tasks();track task.id){<label
  ><input type="checkbox" [checked]="task.done" (change)="toggle(task.id)" /> {{task.title}}</label
>}
<p>Remaining tasks: {{incomplete().length}}</p>
```

## Try it step by step

1. Toggle each task.
2. Compare stored tasks with the derived incomplete list.
3. Navigate away and back to observe component-owned state reset.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using an effect to copy a value that can be derived with computed().
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/signals
- https://ngrx.io/guide/signals
