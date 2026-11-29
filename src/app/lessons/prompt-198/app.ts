import { httpResource } from '@angular/common/http';
import { Component, signal } from '@angular/core';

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
