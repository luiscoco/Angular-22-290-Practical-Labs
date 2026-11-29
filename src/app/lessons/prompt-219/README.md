# Prompt 219: End-to-end testing

Build Playwright tests for login, search, CRUD, and navigation workflows.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-219**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

A created product appears in a later filtered API result and the browser workflow is automated.

![Application output](../../../../docs/screenshots/prompt-219.png)

## Concepts explained through this application

- **User locator**: Match visible semantics.
- **Isolation**: Start from known data.
- **Workflow**: Verify a complete outcome.

The example performs actual HTTP requests against resettable classroom data. The end-to-end test follows user-visible labels and checks persisted results after navigation.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-prompt-219',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly http = inject(HttpClient);
  readonly query = signal('');
  readonly name = signal('Student item');
  readonly products = signal<{ id: string; name: string }[]>([]);
  load() {
    this.http
      .get<{ id: string; name: string }[]>('/api/products', { params: { q: this.query() } })
      .subscribe((value) => this.products.set(value));
  }
  create() {
    this.http.post('/api/products', { name: this.name(), price: 10 }).subscribe(() => this.load());
  }
}
```

### Working template

```html
<h2>Search and create workflow</h2>
<label>Search inventory<input [ngModel]="query()" (ngModelChange)="query.set($event)" /></label
><button (click)="load()">Search inventory</button
><label>New product name<input [ngModel]="name()" (ngModelChange)="name.set($event)" /></label
><button (click)="create()">Create product</button>
<ul>
  @for(product of products();track product.id){
  <li>{{product.name}}</li>
  }
</ul>
```

## Try it step by step

1. Search for Book.
2. Create a distinct product and search for it.
3. Run the checked-in Playwright workflow test.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using arbitrary timeouts instead of waiting for the actual outcome.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://playwright.dev/docs/best-practices
