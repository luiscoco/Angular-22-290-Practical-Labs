import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-115',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly state = signal('Ready');
  load() {
    this.state.set('Loading');
    this.http.get('/api/error?status=500&lesson=115').subscribe({
      next: () => this.state.set('Unexpected success'),
      error: (error: HttpErrorResponse) =>
        this.state.set('Request failed with HTTP ' + error.status + '. Retry when ready.'),
    });
  }
}
