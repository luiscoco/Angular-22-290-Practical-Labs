import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FormField, form, required } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-240',
  standalone: true,
  imports: [FormField, FormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly http = inject(HttpClient);
  readonly model = signal({ project: 'Accessible learning portal' });
  readonly fields = form(this.model, (path) => required(path.project));
  readonly tenant = signal('alpha');
  readonly data = signal<unknown>(null);
  readonly status = signal('Sign in to the classroom tenant');
  readonly events = signal<string[]>([]);
  private stream?: EventSource;
  constructor() {
    inject(DestroyRef).onDestroy(() => this.stream?.close());
  }
  login() {
    this.http.post('/api/session', { role: 'instructor' }).subscribe(() => {
      this.status.set('Instructor session ready');
      this.load();
    });
  }
  load() {
    this.http.get('/api/tenants/' + encodeURIComponent(this.tenant()) + '/dashboard').subscribe({
      next: (value) => this.data.set(value),
      error: (error) => {
        this.data.set(null);
        this.status.set('Tenant access denied: ' + error.status);
      },
    });
  }
  connect() {
    this.stream?.close();
    this.stream = new EventSource('/api/events');
    this.stream.onmessage = (event) =>
      this.events.update((values) => [event.data, ...values].slice(0, 5));
  }
  save() {
    if (this.fields().invalid()) return;
    this.http
      .post('/api/tenants/' + encodeURIComponent(this.tenant()) + '/projects', this.model())
      .subscribe({
        next: () => {
          this.status.set('Project saved on the tenant API');
          this.load();
        },
        error: (error) => this.status.set('Project save denied: ' + error.status),
      });
  }
}
