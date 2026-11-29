# Prompt 198: Large datasets

Optimize tables with stable identities, pagination, and virtual scrolling.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-198**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Only one server page is loaded and a window of that page is rendered.

![Application output](../../../../docs/screenshots/prompt-198.png)

## Concepts explained through this application

- **Stable key**: Preserve DOM identity.
- **Pagination**: Limit loaded data.
- **Windowing**: Limit rendered data.

Pagination bounds network data while virtualization bounds rendered DOM. The small classroom fixture is for inspection; increase its seed size for meaningful production-scale profiling.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { from } from 'rxjs';
import { max } from '@angular/forms/signals';

import { ScrollingModule } from '@angular/cdk/scrolling';
interface Product {
  id: string;
  name: string;
}
interface Page {
  items: Product[];
  total: number;
}

@Component({
  selector: 'app-prompt-198',
  standalone: true,
  imports: [ScrollingModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly page = signal(1);
  readonly rows = httpResource<Page>(() => '/api/products?page=' + this.page() + '&size=50');
  readonly trackId = (_: number, row: Product) => row.id;
  readonly next = (page: number) => page + 1;
  readonly previous = (page: number) => Math.max(1, page - 1);
}
```

### Working template

```html
<h2>Server paging plus a rendered window</h2>
<button [disabled]="page()===1" (click)="page.update(previous)">Previous page</button
><button
  [disabled]="rows.isLoading()||(rows.hasValue()&&page()*50>=rows.value().total)"
  (click)="page.update(next)"
>
  Next page
</button>
<p>Page: {{page()}}</p>
@if(rows.hasValue()){
<p>Total records: {{rows.value().total}}; loaded this page: {{rows.value().items.length}}</p>
<cdk-virtual-scroll-viewport itemSize="48" class="viewport"
  ><div *cdkVirtualFor="let row of rows.value().items;trackBy:trackId" class="row">
    {{row.id}} — {{row.name}}
  </div></cdk-virtual-scroll-viewport
>}
```

### Component styles

```css
.viewport {
  height: 384px;
  background: white;
}
.row {
  height: 48px;
  padding: 12px;
  box-sizing: border-box;
}
```

## Try it step by step

1. Start the API.
2. Inspect the bounded server response and rendered DOM count separately.
3. Change pages and compare stable row IDs.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using virtual scrolling as a substitute for server pagination.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/best-practices/runtime-performance
- https://angular.dev/guide/templates/defer
