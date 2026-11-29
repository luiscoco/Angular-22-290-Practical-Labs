import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

import { ClassroomCache } from '../../http-support';

@Component({
  selector: 'app-prompt-119',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly cache = inject(ClassroomCache);
  readonly version = signal(0);
  readonly result = signal<unknown>(null);
  load() {
    this.http
      .get('/api/public/catalog?lesson=119&v=' + this.version())
      .subscribe((data) => this.result.set(data));
  }
  invalidate() {
    this.cache.clear();
    this.version.update((n) => n + 1);
    this.load();
  }
}
