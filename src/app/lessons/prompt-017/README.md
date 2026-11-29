# Prompt 017: Functional programming

Implement immutable transformations using map, filter, reduce, and object spread.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-017**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The initial derived values are [10,20] and total 30; adding 8 increases total to 46.

![Application output](../../../../docs/screenshots/prompt-017.png)

## Concepts explained through this application

- **filter**: Select matching items into a new array.
- **map / spread**: Build changed items as new objects.
- **reduce**: Aggregate values with an explicit seed.

A filter/map/reduce pipeline describes selection, transformation and aggregation. computed caches the derivation until its signal dependency changes; immutable writes notify Angular.

### Working TypeScript

This is the example component source.

```typescript
import { Component, computed, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { filter, map } from 'rxjs';

@Component({
  selector: 'app-prompt-017',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly prices = signal([5, 10, 20]);
  readonly affordable = computed(() =>
    this.prices()
      .filter((p) => p <= 10)
      .map((p) => p * 2),
  );
  readonly total = computed(() => this.affordable().reduce((a, b) => a + b, 0));
  readonly addPrice = (prices: number[]) => [...prices, 8];
}
```

### Working template

```html
<h2>Functional data pipeline</h2>
<p>Input: {{ prices() | json }}</p>
<p>Filtered and doubled: {{ affordable() | json }}</p>
<p>Total: {{ total() }}</p>
<button (click)="prices.update(addPrice)">Add 8</button>
```

## Try it step by step

1. Compare the original array with the derived array.
2. Add 8 and observe the recomputed total.
3. Inspect why filter and map leave the source intact.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Mutating p.price inside a transformation.
- Calling reduce without a seed for an empty array.
- Calling sort directly on the source array.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array
- https://angular.dev/guide/signals
