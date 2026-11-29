# Prompt 072: Injectable services

Compare @Service() and @Injectable() with practical examples.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-072**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Nonnegative quantity multiplied by 12 produces the current total.

![Application output](../../../../docs/screenshots/prompt-072.png)

## Concepts explained through this application

- **Service**: Encapsulate reusable logic.
- **Method**: Expose a small typed operation.
- **Injection**: Obtain the dependency through DI.

The service encapsulates pricing policy while the component owns user input and derives presentation. DI supplies the service rather than the component constructing it.

### Working TypeScript

This is the example component source.

```typescript
import { Component, Injectable, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { max } from '@angular/forms/signals';

@Injectable({ providedIn: 'root' })
class Pricing {
  total(quantity: number) {
    return Math.max(0, quantity) * 12;
  }
}

@Component({
  selector: 'app-prompt-072',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly pricing = inject(Pricing);
  readonly quantity = signal(2);
  readonly total = computed(() => this.pricing.total(this.quantity()));
}
```

### Working template

```html
<h2>Injectable business logic</h2>
<label
  >Quantity <input type="number" [ngModel]="quantity()" (ngModelChange)="quantity.set($event)"
/></label>
<p>Total: {{total()}}</p>
```

## Try it step by step

1. Change quantity.
2. Inspect the injected service method.
3. Replace Pricing with a test fake without changing template code.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Putting unrelated UI responsibilities into the service.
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
