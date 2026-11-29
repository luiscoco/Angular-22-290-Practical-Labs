import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { of } from 'rxjs';

@Component({
  selector: 'app-prompt-121',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly events = signal<string[]>([]);
  run() {
    this.events.set([]);
    of(1, 2, 3).subscribe({
      next: (value) => this.events.update((xs) => [...xs, 'next: ' + value]),
      complete: () => this.events.update((xs) => [...xs, 'complete']),
    });
  }
}
