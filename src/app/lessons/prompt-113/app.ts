import { JsonPipe } from '@angular/common';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Page {
  items: { id: string; name: string }[];
  total: number;
  page: number;
  size: number;
}

@Component({
  selector: 'app-prompt-113',
  standalone: true,
  imports: [FormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly page = signal(1);
  readonly query = signal('');
  readonly result = signal<Page | null>(null);
  load() {
    const params = new HttpParams().set('page', this.page()).set('size', 5).set('q', this.query());
    this.http.get<Page>('/api/products', { params }).subscribe((data) => this.result.set(data));
  }
  next() {
    this.page.update((n) => n + 1);
    this.load();
  }
}
