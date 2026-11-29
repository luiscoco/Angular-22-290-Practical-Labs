import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-219',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly http = inject(HttpClient);
  readonly query = signal('');
  readonly name = signal('Student item');
  readonly products = signal<{ id: string; name: string }[]>([]);
  load() {
    this.http
      .get<{ id: string; name: string }[]>('/api/products', { params: { q: this.query() } })
      .subscribe((value) => this.products.set(value));
  }
  create() {
    this.http.post('/api/products', { name: this.name(), price: 10 }).subscribe(() => this.load());
  }
}
