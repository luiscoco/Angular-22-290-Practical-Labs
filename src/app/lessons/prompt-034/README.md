# Prompt 034: Two-way binding

Build an editable rating component using model().

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-034**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Both child and parent display the same value after either side changes it.

![Application output](../../../../docs/screenshots/prompt-034.png)

## Concepts explained through this application

- **model()**: A writable component input.
- **Two-way binding**: Connect parent and child values.
- **Change output**: Angular creates a matching valueChange output.

model supplies a writable child value and its change output. The parent’s writable Signal participates directly in banana-in-a-box binding.

### Working TypeScript

This is the example component source.

```typescript
import { Component, model, signal } from '@angular/core';

@Component({
  selector: 'quantity-stepper',
  template: '<button (click)="value.update(increment)">Child: {{value()}}</button>',
})
class QuantityStepper {
  readonly value = model(1);
  readonly increment = (n: number) => n + 1;
}

@Component({
  selector: 'app-prompt-034',
  standalone: true,
  imports: [QuantityStepper],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly quantity = signal(1);
}
```

### Working template

```html
<h2>Model-based two-way binding</h2>
<quantity-stepper [(value)]="quantity" />
<p>Parent value: {{quantity()}}</p>
<button (click)="quantity.set(10)">Set from parent</button>
```

## Try it step by step

1. Increment through the child.
2. Set 10 from the parent.
3. Inspect the child model’s generated valueChange contract.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using input() when the child must update the bound value.
- Calling score() in the two-way binding target.
- Adding a duplicate ratingChange output manually.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/components/model-inputs
