import { JsonPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-197',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly heading = signal('Scores');
  readonly scores = signal([3, 1, 2], { debugName: 'scores' });
  calculations = 0;
  readonly sorted = computed(
    () => {
      this.calculations++;
      return [...this.scores()].sort((a, b) => a - b);
    },
    { debugName: 'sorted scores' },
  );
  rename() {
    this.heading.set('Latest scores');
  }
  add() {
    this.scores.update((values) => [...values, values.length + 1]);
  }
}
