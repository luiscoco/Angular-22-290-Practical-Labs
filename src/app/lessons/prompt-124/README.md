# Prompt 124: Reactive search

Implement debounced API search using debounceTime() and switchMap().

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-124**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Search results follow the latest query without stale responses winning.

![Application output](../../../../docs/screenshots/prompt-124.png)

## Concepts explained through this application

- **Debounce**: Wait for a typing pause.
- **Distinct**: Skip unchanged queries.
- **switchMap**: Cancel obsolete search retrieval.

valueChanges supplies user input. debounceTime reduces request frequency, distinctUntilChanged skips repeated terms and switchMap replaces obsolete inner requests. The inner catch preserves the search stream after one failed request.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, debounceTime, distinctUntilChanged, of, startWith, switchMap } from 'rxjs';

interface Product {
  id: string;
  name: string;
}

@Component({
  selector: 'app-prompt-124',
  standalone: true,
  imports: [ReactiveFormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly query = new FormControl('', { nonNullable: true });
  readonly results = toSignal(
    this.query.valueChanges.pipe(
      startWith(this.query.value),
      debounceTime(250),
      distinctUntilChanged(),
      switchMap((q) =>
        this.http
          .get<Product[]>('/api/products?q=' + encodeURIComponent(q))
          .pipe(catchError(() => of([]))),
      ),
    ),
    { initialValue: [] },
  );
}
```

### Working template

```html
<h2>Reactive search</h2>
<label>Search products <input [formControl]="query" /></label>
<ul>
  @for(product of results();track product.id){
  <li>{{product.name}}</li>
  }
</ul>
```

## Try it step by step

1. Start the API and type quickly.
2. Pause to trigger a search.
3. Inspect obsolete request cancellation when the query changes again.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using mergeMap when old search results must not win.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://rxjs.dev/guide/operators
- https://angular.dev/ecosystem/rxjs-interop
