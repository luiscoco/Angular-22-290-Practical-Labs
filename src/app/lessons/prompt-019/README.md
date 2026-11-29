# Prompt 019: Generics in services

Build a reusable CRUD service with typed requests and responses.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-019**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Products accumulate while the generic contract preserves their id/name shape.

![Application output](../../../../docs/screenshots/prompt-019.png)

## Concepts explained through this application

- **Generic method**: Parameterize body and result types.
- **HttpClient**: Return an Observable response.
- **Subscription**: Sending starts when subscribed.

The repository implementation is generic, while its Product instance accepts only products. Returning a copy prevents a consumer from mutating the private storage array directly.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';

interface Product {
  id: number;
  name: string;
}
class Repository<T> {
  private items: T[] = [];
  add(item: T) {
    this.items = [...this.items, item];
  }
  all(): T[] {
    return [...this.items];
  }
}

@Component({
  selector: 'app-prompt-019',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly repository = new Repository<Product>();
  readonly products = signal<Product[]>([]);
  add() {
    this.repository.add({
      id: this.products().length + 1,
      name: 'Product ' + (this.products().length + 1),
    });
    this.products.set(this.repository.all());
  }
}
```

### Working template

```html
<h2>Generic repository</h2>
<button (click)="add()">Add typed product</button>
<pre>{{ products() | json }}</pre>
```

## Try it step by step

1. Add two products.
2. Inspect the reusable Repository<T>.
3. Try adding an incompatible item and inspect the TypeScript failure.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Creating an HTTP Observable without subscribing.
- Treating a generic result type as JSON validation.
- Subscribing repeatedly and unintentionally repeating POST.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/http/making-requests
- https://www.typescriptlang.org/docs/handbook/2/generics.html
