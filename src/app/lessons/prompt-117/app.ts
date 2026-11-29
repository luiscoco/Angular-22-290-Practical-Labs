import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

import { HeaderSession } from '../../http-support';

@Component({
  selector: 'app-prompt-117',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly session = inject(HeaderSession);
  readonly result = signal<unknown>(null);
  load() {
    this.http.get('/api/echo?lesson=117').subscribe((data) => this.result.set(data));
  }
}
