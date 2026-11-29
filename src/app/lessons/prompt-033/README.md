# Prompt 033: Component outputs

Implement parent-child events using output().

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-033**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The parent displays the emitted order with id 42 and quantity 2.

![Application output](../../../../docs/screenshots/prompt-033.png)

## Concepts explained through this application

- **output()**: Declare an Angular component output.
- **emit()**: Notify listeners with a typed payload.
- **Parent handler**: Decide what the event means.

output<OrderEvent>() gives the event a typed public payload. The parent receives the value through $event and decides what application state to update.

### Working TypeScript

This is the example component source.

```typescript
import { Component, output, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';

interface OrderEvent {
  id: number;
  quantity: number;
}
@Component({
  selector: 'order-button',
  template: '<button (click)="ordered.emit({id:42,quantity:2})">Place demo order</button>',
})
class OrderButton {
  readonly ordered = output<OrderEvent>();
}

@Component({
  selector: 'app-prompt-033',
  standalone: true,
  imports: [OrderButton, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly receipt = signal<OrderEvent | null>(null);
}
```

### Working template

```html
<h2>Typed component output</h2>
<order-button (ordered)="receipt.set($event)" />
<pre>{{receipt() | json}}</pre>
```

## Try it step by step

1. Place the demo order.
2. Inspect the emitted payload.
3. Change the quantity type incorrectly and run a build to see the contract enforced.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Confusing the payload with a native DOM Event.
- Expecting Angular custom outputs to bubble through the DOM.
- Mutating parent state directly inside the child.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/components/outputs
