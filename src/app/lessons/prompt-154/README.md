# Prompt 154: Derived selectors

Create filtered, sorted, and aggregated computed state.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-154**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The sorted filtered list and its aggregate total remain consistent.

![Application output](../../../../docs/screenshots/prompt-154.png)

## Concepts explained through this application

- **Filter**: Match a query.
- **Sort**: Copy before ordering.
- **Aggregate**: Reduce selected values.

Selectors compose filtering, ordering and aggregation without duplicating writable state. The source array remains untouched by sorting the filtered copy.

### Working TypeScript

This is the example component source.

```typescript
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { filter } from 'rxjs';

@Component({
  selector: 'app-prompt-154',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly products = signal([
    { id: 1, name: 'Book', price: 12 },
    { id: 2, name: 'Pen', price: 3 },
    { id: 3, name: 'Workbook', price: 8 },
  ]);
  readonly query = signal('');
  readonly visible = computed(() =>
    this.products()
      .filter((item) => item.name.toLowerCase().includes(this.query().toLowerCase()))
      .sort((a, b) => a.price - b.price),
  );
  readonly total = computed(() => this.visible().reduce((sum, item) => sum + item.price, 0));
}
```

### Working template

```html
<h2>Derived selectors</h2>
<input aria-label="Filter products" [ngModel]="query()" (ngModelChange)="query.set($event)" />
<ul>
  @for(item of visible();track item.id){
  <li>{{item.name}} — {{item.price}}</li>
  }
</ul>
<p>Visible total: {{total()}}</p>
```

## Try it step by step

1. Compare price ordering.
2. Filter Book.
3. Inspect that filter creates a copy before sort mutates it.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Sorting the original signal array in place.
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
