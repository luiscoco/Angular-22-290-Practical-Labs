import { JsonPipe } from '@angular/common';
import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-056',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly user = signal(
    { id: 1, name: 'Ada' },
    { equal: (a, b) => a.id === b.id && a.name === b.name },
  );
  readonly events = signal<string[]>([]);
  constructor() {
    effect(() => {
      const name = this.user().name;
      this.events.update((xs) => [...xs, 'Observed ' + name]);
    });
  }
  same() {
    this.user.set({ id: 1, name: 'Ada' });
  }
  change() {
    this.user.set({ id: 1, name: 'Grace' });
  }
}
