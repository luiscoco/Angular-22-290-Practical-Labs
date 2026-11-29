# Prompt 164: Data tables

Build an enterprise data table with filtering, sorting, pagination, and row actions.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-164**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Sorting, pagination, filtering and row actions operate on real table data.

![Application output](../../../../docs/screenshots/prompt-164.png)

## Concepts explained through this application

- **Data source**: Filter local rows.
- **Sort**: Order columns.
- **Paginator**: Bound the visible page.

MatTableDataSource composes local filtering, sort and pagination after view queries resolve. This is a client-data example; server paging must send page/sort/filter state to the API rather than paginate one fetched page.

### Working TypeScript

This is the example component source.

```typescript
import { Component, afterNextRender, signal, viewChild } from '@angular/core';
import { filter, from } from 'rxjs';

import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-prompt-164',
  standalone: true,
  imports: [MatTableModule, MatSortModule, MatPaginatorModule, MatButtonModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly data = new MatTableDataSource(
    Array.from({ length: 20 }, (_, index) => ({
      id: index + 1,
      name: 'Product ' + (index + 1),
      price: 20 - index,
    })),
  );
  readonly columns = ['id', 'name', 'price', 'actions'];
  readonly sort = viewChild(MatSort);
  readonly pager = viewChild(MatPaginator);
  readonly selected = signal('');
  constructor() {
    afterNextRender(() => {
      this.data.sort = this.sort() ?? null;
      this.data.paginator = this.pager() ?? null;
    });
  }
  apply(value: string) {
    this.data.filter = value.trim().toLowerCase();
    this.data.paginator?.firstPage();
  }
}
```

### Working template

```html
<h2>Material data table</h2>
<label>Filter rows <input #search (input)="apply(search.value)" /></label>
<table mat-table [dataSource]="data" matSort>
  <ng-container matColumnDef="id"
    ><th mat-header-cell *matHeaderCellDef mat-sort-header>ID</th>
    <td mat-cell *matCellDef="let row">{{row.id}}</td></ng-container
  ><ng-container matColumnDef="name"
    ><th mat-header-cell *matHeaderCellDef mat-sort-header>Name</th>
    <td mat-cell *matCellDef="let row">{{row.name}}</td></ng-container
  ><ng-container matColumnDef="price"
    ><th mat-header-cell *matHeaderCellDef mat-sort-header>Price</th>
    <td mat-cell *matCellDef="let row">{{row.price}}</td></ng-container
  ><ng-container matColumnDef="actions"
    ><th mat-header-cell *matHeaderCellDef>Action</th>
    <td mat-cell *matCellDef="let row">
      <button mat-button (click)="selected.set(row.name)">Select {{row.id}}</button>
    </td></ng-container
  >
  <tr mat-header-row *matHeaderRowDef="columns"></tr>
  <tr mat-row *matRowDef="let row; columns:columns;"></tr>
</table>
<mat-paginator [pageSize]="5" [pageSizeOptions]="[5,10]" />
<p>Selected: {{selected()}}</p>
```

## Try it step by step

1. Sort by price.
2. Go to another page and then filter.
3. Select a row and inspect its stable ID.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using client-side pagination on only one server-loaded page.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://material.angular.dev/components/categories
- https://material.angular.dev/cdk/categories
