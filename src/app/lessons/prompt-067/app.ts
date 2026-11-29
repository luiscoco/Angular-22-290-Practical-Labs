import { httpResource } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Product {
  id: string;
  name: string;
}

@Component({
  selector: 'app-prompt-067',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly query = signal('Book');
  readonly products = httpResource<Product[]>(
    () => '/api/products?q=' + encodeURIComponent(this.query()),
  );
}
