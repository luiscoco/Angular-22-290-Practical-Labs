import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-060',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  plain = 0;
  readonly reactive = signal(0);
  readonly refresh = signal(0);
  runPlain() {
    setTimeout(() => this.plain++, 400);
  }
  runSignal() {
    setTimeout(() => this.reactive.update((n) => n + 1), 400);
  }
  readonly increment = (n: number) => n + 1;
}
