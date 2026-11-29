# Prompt 011: Types and interfaces

Build strongly typed domain models using interfaces, type aliases, and unions.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-011**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The product renders with a numeric price; incompatible assignments fail compilation.

![Application output](../../../../docs/screenshots/prompt-011.png)

## Concepts explained through this application

- **Interface**: Describe an object shape.
- **Type alias**: Name a reusable type.
- **Union**: Allow only the listed alternatives.

An interface describes the data contract used by component code and strict templates. It does not validate untrusted JSON at runtime. The rendered card demonstrates the accepted shape.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';

interface Product {
  id: number;
  name: string;
  price: number;
}

@Component({
  selector: 'app-prompt-011',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly product: Product = { id: 1, name: 'Book', price: 12 };
}
```

### Working template

```html
<h2>Typed product</h2>
<pre>{{ product | json }}</pre>
<p>{{ product.name }} costs {{ product.price }}</p>
```

## Try it step by step

1. Inspect the Product interface.
2. Change price to another number.
3. Try assigning a string to price, run the build and then restore the valid value.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using any instead of a domain model.
- Confusing optional properties with nullable values.
- Assuming an interface validates fetched JSON.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://www.typescriptlang.org/docs/handbook/2/everyday-types.html
- https://angular.dev/guide/components
