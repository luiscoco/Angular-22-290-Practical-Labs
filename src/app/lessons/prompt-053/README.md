# Prompt 053: Signal dependencies

Demonstrate automatic dependency tracking and lazy evaluation.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-053**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Result remains zero when disabled and follows value × 2 when enabled.

![Application output](../../../../docs/screenshots/prompt-053.png)

## Concepts explained through this application

- **Read tracking**: Reads register dependencies.
- **Conditional dependency**: A branch can add or remove a dependency.
- **Lazy evaluation**: Computed values evaluate when needed.

Only Signals read in the most recent computation become dependencies. The disabled branch does not read value; enabling the branch adds that dependency.

### Working TypeScript

This is the example component source.

```typescript
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-053',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly enabled = signal(false);
  readonly value = signal(10);
  readonly result = computed(() => (this.enabled() ? this.value() * 2 : 0));
}
```

### Working template

```html
<h2>Dynamic dependency graph</h2>
<label
  ><input type="checkbox" [ngModel]="enabled()" (ngModelChange)="enabled.set($event)" /> Read
  value</label
><label
  >Value <input type="number" [ngModel]="value()" (ngModelChange)="value.set($event)"
/></label>
<p>Derived result: {{result()}}</p>
```

## Try it step by step

1. Change value while Read value is off.
2. Enable it and change value again.
3. Inspect the Signal Graph dependency edge in Angular DevTools.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming an unread branch registers dependencies.
- Expecting computed code to run before it is read.
- Using mutations outside tracked signal writes.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/signals
- https://angular.dev/ecosystem/rxjs-interop
