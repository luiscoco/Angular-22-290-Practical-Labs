# Prompt 056: Custom equality

Prevent unnecessary updates using signal equality functions.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-056**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

An equivalent value does not add a reactive observation; a changed name does.

![Application output](../../../../docs/screenshots/prompt-056.png)

## Concepts explained through this application

- **Equality function**: Decide whether values differ.
- **New object**: A new reference can still be equal.
- **Consumer**: Recomputes only after a relevant change.

The equality function decides whether a replacement is meaningfully different. Equal id/name objects suppress notification even when their object identity differs.

### Working TypeScript

This is the example component source.

```typescript
import { Component, effect, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-prompt-056',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly user = signal(
    { id: 1, name: 'Ada' },
    { equal: (a, b) => a.id === b.id && a.name === b.name },
  );
  readonly events = signal<string[]>([]);
  constructor() {
    effect(() => {
      const name = this.user().name;
      this.events.update((xs) => [...xs, 'Observed ' + name]);
    });
  }
  same() {
    this.user.set({ id: 1, name: 'Ada' });
  }
  change() {
    this.user.set({ id: 1, name: 'Grace' });
  }
}
```

### Working template

```html
<h2>Custom equality</h2>
<button (click)="same()">Set equivalent Ada object</button
><button (click)="change()">Change to Grace</button>
<pre>{{events() | json}}</pre>
```

## Try it step by step

1. Observe the initial event.
2. Set an equivalent Ada object and compare the event count.
3. Change to Grace and observe a new event.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Ignoring a field that consumers actually need.
- Using an expensive comparator without measurement.
- Mutating the existing object instead of setting a new value.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/signals
- https://angular.dev/ecosystem/rxjs-interop
