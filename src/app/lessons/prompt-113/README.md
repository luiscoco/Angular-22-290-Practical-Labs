# Prompt 113: HTTP parameters

Build filtered, sorted, and paginated API requests.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-113**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The API returns a bounded page and total matching the encoded query.

![Application output](../../../../docs/screenshots/prompt-113.png)

## Concepts explained through this application

- **HttpParams**: Encode query parameters.
- **Immutability**: Retain returned parameter objects.
- **Pagination**: Agree on indexing with the API.

HttpParams is immutable: each set returns a new instance. The chained construction preserves all parameters and lets HttpClient encode them.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpParams } from '@angular/common/http';

interface Page {
  items: { id: string; name: string }[];
  total: number;
  page: number;
  size: number;
}

@Component({
  selector: 'app-prompt-113',
  standalone: true,
  imports: [FormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly page = signal(1);
  readonly query = signal('');
  readonly result = signal<Page | null>(null);
  load() {
    const params = new HttpParams().set('page', this.page()).set('size', 5).set('q', this.query());
    this.http.get<Page>('/api/products', { params }).subscribe((data) => this.result.set(data));
  }
  next() {
    this.page.update((n) => n + 1);
    this.load();
  }
}
```

### Working template

```html
<h2>Immutable HTTP parameters</h2>
<label>Search <input [ngModel]="query()" (ngModelChange)="query.set($event)" /></label
><button (click)="page.set(1);load()">Search</button><button (click)="next()">Next page</button>
<p>Page: {{page()}}</p>
<pre>{{result() | json}}</pre>
```

## Try it step by step

1. Search for Book.
2. Inspect page, size and q in the request URL.
3. Go to another page and compare results.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Calling set() without retaining its returned value.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/http/making-requests
- https://angular.dev/guide/http/interceptors
