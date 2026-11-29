import { Component, afterNextRender, signal, viewChild } from '@angular/core';

import { MatButtonModule } from '@angular/material/button';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';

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
