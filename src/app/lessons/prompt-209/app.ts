import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-209',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly publicConfig = {
    apiBase: '/api',
    deployment: 'classroom',
    oidcClientId: 'public-browser-client',
  };
  readonly server = signal<unknown>(null);
  private readonly http = inject(HttpClient);
  inspect() {
    this.http.get('/api/public-config').subscribe((value) => this.server.set(value));
  }
}
