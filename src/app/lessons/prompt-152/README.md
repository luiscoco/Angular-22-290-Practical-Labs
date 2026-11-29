# Prompt 152: Shared state

Build a shopping cart store using an injectable Signals service.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-152**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Repeated additions increase quantity and the shared total follows item changes.

![Application output](../../../../docs/screenshots/prompt-152.png)

## Concepts explained through this application

- **Service store**: Share feature state.
- **Read-only view**: Protect mutations.
- **Computed total**: Derive cart cost.

A root service owns cart mutations and exposes read-only state plus a computed total. The UI calls explicit actions instead of changing exposed arrays in place.

### Working TypeScript

This is the example component source.

```typescript
import { Component, Injectable, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { filter, map } from 'rxjs';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}
@Injectable({ providedIn: 'root' })
class CartStore {
  private readonly state = signal<CartItem[]>([]);
  readonly items = this.state.asReadonly();
  readonly total = computed(() =>
    this.state().reduce((sum, item) => sum + item.price * item.quantity, 0),
  );
  add(product: Omit<CartItem, 'quantity'>) {
    this.state.update((items) =>
      items.some((item) => item.id === product.id)
        ? items.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
          )
        : [...items, { ...product, quantity: 1 }],
    );
  }
  remove(id: number) {
    this.state.update((items) => items.filter((item) => item.id !== id));
  }
}

@Component({
  selector: 'app-prompt-152',
  standalone: true,
  imports: [CurrencyPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly cart = inject(CartStore);
}
```

### Working template

```html
<h2>Shared shopping cart store</h2>
<button (click)="cart.add({id:1,name:'Book',price:12})">Add Book</button
><button (click)="cart.add({id:2,name:'Pen',price:3})">Add Pen</button>@for(item of
cart.items();track item.id){
<p>
  {{item.name}} × {{item.quantity}}
  <button (click)="cart.remove(item.id)">Remove {{item.name}}</button>
</p>
}<strong>Total: {{cart.total() | currency:'EUR'}}</strong>
```

## Try it step by step

1. Add the same product twice.
2. Add a different product and remove one.
3. Navigate away and return to compare root store lifetime with local state.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Mutating objects exposed by a read-only signal; it is not a deep freeze.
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
