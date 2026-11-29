# Prompt 052: Computed Signals

Build a shopping cart that calculates totals using computed().

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-052**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The initial total is 24 and always follows the two numeric inputs.

![Application output](../../../../docs/screenshots/prompt-052.png)

## Concepts explained through this application

- **Source signals**: Store writable inputs.
- **computed()**: Create a read-only derived value.
- **Memoization**: Reuse a result until dependencies change.

computed tracks the price and quantity reads, caches their derived result and invalidates it when either changes. It removes the need to synchronize a second mutable total.

### Working TypeScript

This is the example component source.

```typescript
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-052',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly price = signal(12);
  readonly quantity = signal(2);
  readonly total = computed(() => this.price() * this.quantity());
}
```

### Working template

```html
<h2>Computed order total</h2>
<label>Price <input type="number" [ngModel]="price()" (ngModelChange)="price.set($event)" /></label
><label
  >Quantity
  <input type="number" [ngModel]="quantity()" (ngModelChange)="quantity.set($event)" /></label
><strong>Total: {{total()}}</strong>
```

## Try it step by step

1. Change either input.
2. Observe the derived total.
3. Try assigning to total and inspect why a computed is read-only.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Trying to call set() on a computed signal.
- Copying the result through an effect.
- Performing side effects in a computed callback.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/api/core/computed
- https://angular.dev/guide/signals
