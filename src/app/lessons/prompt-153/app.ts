import { JsonPipe } from '@angular/common';
import { Component, DestroyRef, inject, signal } from '@angular/core';

type LoadState =
  | { kind: 'idle' | 'loading' }
  | { kind: 'success'; items: string[] }
  | { kind: 'error'; message: string };

@Component({
  selector: 'app-prompt-153',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly state = signal<LoadState>({ kind: 'idle' });
  private sequence = 0;
  load(fail = false) {
    const version = ++this.sequence;
    this.state.set({ kind: 'loading' });
    setTimeout(() => {
      if (version !== this.sequence) return;
      this.state.set(
        fail
          ? { kind: 'error', message: 'Controlled failure' }
          : { kind: 'success', items: ['Signals', 'Forms'] },
      );
    }, 350);
  }
  constructor() {
    inject(DestroyRef).onDestroy(() => this.sequence++);
  }
}
