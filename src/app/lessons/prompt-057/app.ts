import { JsonPipe } from '@angular/common';
import { Component, effect, signal, untracked } from '@angular/core';

@Component({
  selector: 'app-prompt-057',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly user = signal('Alice');
  readonly count = signal(0);
  readonly logs = signal<string[]>([]);
  readonly increment = (n: number) => n + 1;
  constructor() {
    effect(() => {
      const user = this.user();
      const count = untracked(this.count);
      this.logs.update((xs) => [...xs, user + ' / ' + count]);
    });
  }
}
