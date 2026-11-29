import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';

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
