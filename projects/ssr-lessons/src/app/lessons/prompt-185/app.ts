import { Component, afterNextRender, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-185',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly phase = signal('Server-compatible initial content');
  readonly clicks = signal(0);
  readonly increment = (n: number) => n + 1;
  constructor() {
    afterNextRender(() => this.phase.set('Browser rendering and hydration completed'));
  }
}
