import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-151',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly tasks = signal([
    { id: 1, title: 'Read lesson', done: false },
    { id: 2, title: 'Try example', done: true },
  ]);
  readonly incomplete = computed(() => this.tasks().filter((task) => !task.done));
  toggle(id: number) {
    this.tasks.update((tasks) =>
      tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
    );
  }
}
