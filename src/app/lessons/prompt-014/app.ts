import { Component, signal } from '@angular/core';

type State =
  { kind: 'idle' } | { kind: 'success'; items: string[] } | { kind: 'error'; message: string };

@Component({
  selector: 'app-prompt-014',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly state = signal<State>({ kind: 'idle' });
  load() {
    this.state.set({ kind: 'success', items: ['Signals', 'Routing'] });
  }
  fail() {
    this.state.set({ kind: 'error', message: 'Try again' });
  }
}
