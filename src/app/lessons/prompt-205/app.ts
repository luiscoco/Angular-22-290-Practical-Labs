import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-prompt-205',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly http = inject(HttpClient);
  readonly role = signal('viewer');
  readonly result = signal('Choose a server role');
  login() {
    this.http
      .post('/api/session', { role: this.role() })
      .subscribe(() => this.result.set('Server session set to ' + this.role()));
  }
  remove() {
    this.http
      .post<{ id: string }>('/api/products', { name: 'Permission exercise', price: 1 })
      .pipe(switchMap((item) => this.http.delete('/api/products/' + item.id)))
      .subscribe({
        next: () => this.result.set('Server authorized deletion'),
        error: (error) => this.result.set('Server denied: ' + error.status),
      });
  }
}
