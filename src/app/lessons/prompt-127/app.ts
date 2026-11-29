import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { defer, shareReplay } from 'rxjs';

@Component({
  selector: 'app-prompt-127',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly requests = signal(0);
  readonly shared = defer(() => {
    this.requests.update((n) => n + 1);
    return this.http.get<string[]>('/api/tags');
  }).pipe(shareReplay({ bufferSize: 1, refCount: true }));
  readonly first = toSignal(this.shared, { initialValue: [] });
  readonly second = toSignal(this.shared, { initialValue: [] });
  readonly third = signal<string[]>([]);
  subscribeLater() {
    this.shared.subscribe((value) => this.third.set(value));
  }
}
