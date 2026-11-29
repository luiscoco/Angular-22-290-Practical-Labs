import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-211',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly count = signal(0);
  increment() {
    this.count.update((n) => n + 1);
  }
}
