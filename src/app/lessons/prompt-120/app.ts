import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { forkJoin, of, switchMap } from 'rxjs';

@Component({
  selector: 'app-prompt-120',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly result = signal<unknown>(null);
  load() {
    this.http
      .get<{ id: number }>('/api/me')
      .pipe(
        switchMap((user) =>
          forkJoin({
            user: of(user),
            orders: this.http.get('/api/orders?userId=' + user.id),
            products: this.http.get('/api/products'),
          }),
        ),
      )
      .subscribe({
        next: (value) => this.result.set(value),
        error: () => this.result.set({ error: 'One required request failed' }),
      });
  }
}
