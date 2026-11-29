import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-239',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly http = inject(HttpClient);
  readonly query = signal('');
  readonly page = signal(1);
  readonly name = signal('New inventory item');
  readonly result = signal<{ items: { id: string; name: string; stock: number }[]; total: number }>(
    { items: [], total: 0 },
  );
  readonly status = signal('Start npm run api:dotnet before connecting');
  login() {
    this.http.post('/inventory/session', { role: 'manager' }).subscribe({
      next: () => {
        this.status.set('Authenticated .NET session');
        this.load();
      },
      error: () => this.status.set('Start the .NET 11 backend on port 4401'),
    });
  }
  load() {
    this.http
      .get<{ items: { id: string; name: string; stock: number }[]; total: number }>(
        '/inventory/products',
        { params: { q: this.query(), page: this.page(), size: 5 } },
      )
      .subscribe({
        next: (value) => this.result.set(value),
        error: (error) => this.status.set('Inventory request failed: ' + error.status),
      });
  }
  create() {
    const name = this.name().trim();
    if (!name) {
      this.status.set('Enter a product name');
      return;
    }
    this.http.post('/inventory/products', { name, stock: 10 }).subscribe({
      next: () => {
        this.status.set('Inventory item created');
        this.load();
      },
      error: (error) => this.status.set('Create rejected: ' + error.status),
    });
  }
  remove(id: string) {
    this.http.delete('/inventory/products/' + id).subscribe({
      next: () => {
        this.status.set('Inventory item deleted');
        this.load();
      },
      error: (error) => this.status.set('Delete rejected: ' + error.status),
    });
  }
  next() {
    if (this.page() * 5 >= this.result().total) return;
    this.page.update((n) => n + 1);
    this.load();
  }
  search() {
    this.page.set(1);
    this.load();
  }
  previous() {
    this.page.update((n) => Math.max(1, n - 1));
    this.load();
  }
  restock(item: { id: string; name: string; stock: number }) {
    this.http
      .put('/inventory/products/' + item.id, { name: item.name, stock: item.stock + 1 })
      .subscribe({
        next: () => {
          this.status.set('Inventory stock updated');
          this.load();
        },
        error: (error) => this.status.set('Update rejected: ' + error.status),
      });
  }
}
