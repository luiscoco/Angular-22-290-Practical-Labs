import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-204',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly http = inject(HttpClient);
  readonly session = signal<unknown>(null);
  readonly status = signal('Signed out');
  refresh() {
    this.http.get('/bff/user').subscribe({
      next: (value) => {
        this.session.set(value);
        this.status.set('Session loaded');
      },
      error: () => {
        this.session.set(null);
        this.status.set('No session');
      },
    });
  }
  login() {
    window.location.assign('/bff/login');
  }
  logout() {
    this.http.post('/bff/logout', {}).subscribe(() => {
      this.session.set(null);
      this.status.set('Signed out');
    });
  }
}
