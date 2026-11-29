import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-015',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly selected = signal<{ name: string } | null>(null);
}
