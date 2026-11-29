import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: number;
}

@Component({
  selector: 'app-prompt-013',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly update: Partial<Product> = { name: 'Updated book' };
  readonly summary: Pick<Product, 'id' | 'name'> = { id: 1, name: 'Book' };
}
