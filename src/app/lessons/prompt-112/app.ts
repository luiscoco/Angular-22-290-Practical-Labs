import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Product {
  id: string;
  name: string;
  price: number;
}

@Component({
  selector: 'app-prompt-112',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly items = signal<Product[]>([]);
  readonly message = signal('');
  readonly name = signal('New course');
  load() {
    this.http.get<Product[]>('/api/products').subscribe((xs) => this.items.set(xs));
  }
  login() {
    this.http
      .post('/api/session', { role: 'instructor' })
      .subscribe(() => this.message.set('Local instructor session ready'));
  }
  add() {
    this.http
      .post<Product>('/api/products', { name: this.name(), price: 12, stock: 5 })
      .subscribe(() => this.load());
  }
  rename() {
    const first = this.items()[0];
    if (first)
      this.http
        .patch('/api/products/' + first.id, { name: first.name + ' updated' })
        .subscribe(() => this.load());
  }
  remove() {
    const first = this.items()[0];
    if (first)
      this.http.delete('/api/products/' + first.id).subscribe({
        next: () => this.load(),
        error: () => this.message.set('Use a local instructor session before deleting'),
      });
  }
}
