# Prompt 035: Input derivation

Compute derived component state from reactive inputs.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-035**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The child shows the trimmed uppercase name and stays synchronized.

![Application output](../../../../docs/screenshots/prompt-035.png)

## Concepts explained through this application

- **Input**: A parent-owned source value.
- **computed()**: A read-only derived signal.
- **Dependency tracking**: Recompute when an input read changes.

computed derives presentation from the input Signal and tracks its changes. It avoids copying input values into a second mutable state variable.

### Working TypeScript

This is the example component source.

```typescript
import { Component, computed, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({ selector: 'derived-name', template: '<p>{{display()}}</p>' })
class DerivedName {
  readonly name = input('');
  readonly display = computed(() => this.name().trim().toUpperCase());
}

@Component({
  selector: 'app-prompt-035',
  standalone: true,
  imports: [DerivedName, FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly name = signal('ada');
}
```

### Working template

```html
<h2>Derived input state</h2>
<input aria-label="Name" [ngModel]="name()" (ngModelChange)="name.set($event)" /><derived-name
  [name]="name()"
/>
```

## Try it step by step

1. Type a name with surrounding spaces.
2. Observe the normalized child display.
3. Inspect why the child does not write back to its read-only input.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Copying input values once and losing reactivity.
- Using an effect merely to copy derived state.
- Trying to assign to a computed signal.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/components/inputs
- https://angular.dev/guide/signals
