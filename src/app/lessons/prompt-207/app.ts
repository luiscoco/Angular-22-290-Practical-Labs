import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-207',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly http = inject(HttpClient);
  readonly status = signal('Ready');
  request(code: number) {
    this.http.get('/api/error?status=' + code).subscribe({
      error: (error: HttpErrorResponse) =>
        this.status.set(
          error.status === 401
            ? 'Sign in required'
            : error.status === 403
              ? 'Permission denied'
              : 'Request failed. Try again later.',
        ),
    });
  }
}
