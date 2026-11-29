import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-226',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly http = inject(HttpClient);
  readonly data = signal<unknown>(null);
  readonly status = signal('Ready');
  load() {
    this.http.get('/api/public/catalog').subscribe({
      next: (value) => {
        this.data.set(value);
        this.status.set('Catalog loaded from network or configured worker cache');
      },
      error: () => this.status.set('No cached response available; reconnect and load once'),
    });
  }
}
