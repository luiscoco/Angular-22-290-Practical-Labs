# Prompt 012: Generics

Implement a reusable generic API response and pagination model.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-012**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

A typed page renders its total and product items.

![Application output](../../../../docs/screenshots/prompt-012.png)

## Concepts explained through this application

- **Type parameter**: T stands for an item type.
- **Container**: Page<T> stores typed items.
- **Inference**: Helpers preserve item types.

The type parameter changes the item type while preserving the page shape. Strict templates infer each item as Product, making its name and id available without casts.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';

interface Page<T> {
  items: T[];
  total: number;
}
interface Product {
  id: number;
  name: string;
}

@Component({
  selector: 'app-prompt-012',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly page: Page<Product> = { items: [{ id: 1, name: 'Book' }], total: 1 };
}
```

### Working template

```html
<h2>Generic API page</h2>
<p>Total: {{ page.total }}</p>
@for(item of page.items; track item.id){
<p>{{ item.name }}</p>
}
```

## Try it step by step

1. Inspect Page<T> and its Product specialization.
2. Add another typed product and update total.
3. Create a different Page type and observe that the container contract is reused.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using any loses the item type.
- Assuming a nonempty collection without checking.
- Treating a generic annotation as runtime validation.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://www.typescriptlang.org/docs/handbook/2/generics.html
- https://angular.dev/guide/http/making-requests
