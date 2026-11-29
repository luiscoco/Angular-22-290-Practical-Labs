import { Component } from '@angular/core';

interface Page<T> {
  items: T[];
  total: number;
}
interface Product {
  id: number;
  name: string;
}

@Component({
  selector: 'app-prompt-012',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly page: Page<Product> = { items: [{ id: 1, name: 'Book' }], total: 1 };
}
