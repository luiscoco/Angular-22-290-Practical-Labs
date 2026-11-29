# Prompt 013: Utility types

Demonstrate Partial, Pick, Omit, Record, and Readonly in Angular models.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-013**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The patch may omit fields; the summary exposes only its selected contract.

![Application output](../../../../docs/screenshots/prompt-013.png)

## Concepts explained through this application

- **Partial / Pick**: Optional fields or selected keys.
- **Omit / Record**: Remove keys or map keys to values.
- **Readonly**: Prevent top-level reassignment.

Partial makes each field optional for a patch contract; Pick selects a supported subset. The original entity interface remains required and complete.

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
  selector: 'app-prompt-013',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly update: Partial<Product> = { name: 'Updated book' };
  readonly summary: Pick<Product, 'id' | 'name'> = { id: 1, name: 'Book' };
}
```

### Working template

```html
<h2>Utility type contracts</h2>
<h3>Partial update</h3>
<pre>{{ update | json }}</pre>
<h3>Selected fields</h3>
<pre>{{ summary | json }}</pre>
```

## Try it step by step

1. Compare Partial and Pick declarations.
2. Add a price update to the partial value.
3. Try adding an unselected price to summary and inspect the compiler error before undoing it.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Allowing clients to supply a server-generated id.
- Treating Partial as runtime patch validation.
- Assuming nested objects become deeply readonly.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://www.typescriptlang.org/docs/handbook/utility-types.html
