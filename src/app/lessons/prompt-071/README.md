# Prompt 071: Global services

Implement an application service using Angular 22's @Service() decorator.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-071**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Parent and child share one count and retain it while the application remains running.

![Application output](../../../../docs/screenshots/prompt-071.png)

## Concepts explained through this application

- **Root provider**: One instance per app injector.
- **Shared state**: Consumers read the same service.
- **Signal**: Notify views of state changes.

Both consumers resolve the same root provider. The service outlives one routed component, so revisiting the lesson preserves its application-scoped count.

### Working TypeScript

This is the example component source.

```typescript
import { Component, Injectable, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
class GlobalCart {
  readonly count = signal(0);
  add() {
    this.count.update((n) => n + 1);
  }
}
@Component({ selector: 'cart-counter', template: '<p>Child count: {{cart.count()}}</p>' })
class CartCounter {
  readonly cart = inject(GlobalCart);
}

@Component({
  selector: 'app-prompt-071',
  standalone: true,
  imports: [CartCounter],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly store = inject(GlobalCart);
}
```

### Working template

```html
<h2>Root service state</h2>
<button (click)="store.add()">Add item</button><cart-counter />
<p>Parent count: {{store.count()}}</p>
```

## Try it step by step

1. Add items.
2. Compare parent and child counts.
3. Navigate away and return to see root lifetime state.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Re-providing the service in a child creates a different instance.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/di/defining-dependency-providers
- https://angular.dev/guide/di/dependency-injection-context
