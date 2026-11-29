# Prompt 051: Writable Signals

Build a counter using signal(), set(), and update().

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-051**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Count increments and resets without subscriptions or manual change detection.

![Application output](../../../../docs/screenshots/prompt-051.png)

## Concepts explained through this application

- **signal()**: Create reactive state.
- **set()**: Replace the current value.
- **update()**: Derive the next value from the previous one.

signal creates writable reactive state. set supplies a replacement; update derives its replacement from the current value. Reading count() in the template registers a dependency.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-051',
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
<h2>Writable Signal state</h2>
<button (click)="count.update(increment)">Increment</button
><button (click)="count.set(0)">Reset</button>
<p>Count: {{count()}}</p>
```

## Try it step by step

1. Increment three times.
2. Reset with set.
3. Compare replacing a value with deriving a new one from update.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assigning count = 1 instead of using set().
- Forgetting the getter call in a template.
- Mutating nested data without notifying the signal.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/api/core/signal
- https://angular.dev/guide/signals
