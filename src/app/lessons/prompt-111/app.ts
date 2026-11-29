import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-111',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly user = signal<unknown>(null);
  readonly error = signal('');
  load() {
    this.error.set('');
    this.http.get('/api/me').subscribe({
      next: (user) => this.user.set(user),
      error: () => this.error.set('Start the classroom API, then retry.'),
    });
  }
}
