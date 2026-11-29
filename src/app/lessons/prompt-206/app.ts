import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-206',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly http = inject(HttpClient);
  readonly result = signal('Not submitted');
  seed() {
    this.http.get('/api/xsrf').subscribe(() => this.result.set('XSRF cookie issued'));
  }
  submit() {
    this.http.post('/api/secure-write', { message: 'Student update' }).subscribe({
      next: () => this.result.set('Accepted with matching XSRF header and cookie'),
      error: (error) => this.result.set('Rejected: ' + error.status),
    });
  }
}
