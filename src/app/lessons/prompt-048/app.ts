import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-048',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly captured = signal('');
}
