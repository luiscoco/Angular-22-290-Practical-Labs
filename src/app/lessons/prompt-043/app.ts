import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-043',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly clicks = signal(0);
  readonly key = signal('None');
  readonly increment = (n: number) => n + 1;
  onKey(event: KeyboardEvent) {
    this.key.set(event.key);
  }
}
