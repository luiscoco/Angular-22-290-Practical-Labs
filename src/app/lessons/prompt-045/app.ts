import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-045',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly items = signal([
    { id: 1, name: 'Ada' },
    { id: 2, name: 'Grace' },
  ]);
  reverse() {
    this.items.update((xs) => [...xs].reverse());
  }
}
