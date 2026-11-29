# Prompt 159: NgRx SignalStore

Implement a product feature using the third-party NgRx SignalStore library.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-159**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The store action updates the product list and computed count.

![Application output](../../../../docs/screenshots/prompt-159.png)

## Concepts explained through this application

- **Third-party store**: NgRx Signals.
- **withState**: Define state.
- **patchState**: Apply controlled updates.

NgRx SignalStore composes explicit state, derived state and mutation methods. It is a third-party library, not part of Angular core, and must match the application’s framework compatibility.

### Working TypeScript

This is the example component source.

```typescript
import { Component, computed, inject, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { from } from 'rxjs';

import { signalStore, withState, withComputed, withMethods, patchState } from '@ngrx/signals';
const ProductStore = signalStore(
  { providedIn: 'root' },
  withState({ products: [] as { id: number; name: string }[] }),
  withComputed((store) => ({ count: computed(() => store.products().length) })),
  withMethods((store) => ({
    add(name: string) {
      if (name.trim())
        patchState(store, (state) => ({
          products: [...state.products, { id: state.products.length + 1, name: name.trim() }],
        }));
    },
  })),
);

@Component({
  selector: 'app-prompt-159',
  standalone: true,
  imports: [FormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly store = inject(ProductStore);
  readonly name = signal('Signals workbook');
}
```

### Working template

```html
<h2>NgRx SignalStore product feature</h2>
<input aria-label="Product name" [ngModel]="name()" (ngModelChange)="name.set($event)" /><button
  (click)="store.add(name())"
>
  Add through store action
</button>
<p>Product count: {{store.count()}}</p>
<pre>{{store.products() | json}}</pre>
```

## Try it step by step

1. Add named products.
2. Inspect withState, withComputed and withMethods.
3. Compare the third-party store with the plain service in prompt 152.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming @ngrx/signals is bundled with Angular core.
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
