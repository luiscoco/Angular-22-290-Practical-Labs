import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { retry, switchMap, timeout } from 'rxjs';

@Component({
  selector: 'app-prompt-116',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly result = signal('Ready');
  retryRead() {
    this.http
      .post('/api/reset', {})
      .pipe(switchMap(() => this.http.get('/api/flaky').pipe(retry({ count: 2, delay: 100 }))))
      .subscribe({
        next: (data) => this.result.set(JSON.stringify(data)),
        error: () => this.result.set('Retry budget exhausted'),
      });
  }
  slowRead() {
    this.http
      .get('/api/courses/signals?delay=2000')
      .pipe(timeout({ first: 400 }))
      .subscribe({
        next: () => this.result.set('Completed'),
        error: () => this.result.set('Timed out after 400ms'),
      });
  }
}
