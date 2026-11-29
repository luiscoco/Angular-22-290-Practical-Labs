import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-181',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly clicks = signal(0);
  readonly increment = (n: number) => n + 1;
}
