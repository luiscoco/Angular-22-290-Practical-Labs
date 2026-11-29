# Prompt 067: Reactive HTTP queries

Implement search filters that automatically refresh HTTP resources.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-067**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The result list follows the entered search term.

![Application output](../../../../docs/screenshots/prompt-067.png)

## Concepts explained through this application

- **Query signal**: Own the current filter.
- **Request object**: Construct typed URL parameters.
- **Latest request**: Resource state follows the current input.

The callback reads query(), so a query change produces a new HTTP request. Encoding protects the URL parameter syntax; for production search, debounce input when appropriate.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { httpResource } from '@angular/common/http';

interface Product {
  id: string;
  name: string;
}

@Component({
  selector: 'app-prompt-067',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly query = signal('Book');
  readonly products = httpResource<Product[]>(
    () => '/api/products?q=' + encodeURIComponent(this.query()),
  );
}
```

### Working template

```html
<h2>Reactive HTTP query</h2>
<label>Search products <input [ngModel]="query()" (ngModelChange)="query.set($event)" /></label
>@if(products.isLoading()){
<p>Searching...</p>
}@if(products.hasValue()){@for(product of products.value();track product.id){
<p>{{product.name}}</p>
}}
```

## Try it step by step

1. Start the API.
2. Change the search term.
3. Inspect query encoding and request changes.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Concatenating unescaped query text into a URL.
- Ignoring rapid-input request volume.
- Showing stale results without considering request state.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/http/http-resource
