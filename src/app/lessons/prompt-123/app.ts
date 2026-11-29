import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { filter, from, map } from 'rxjs';

@Component({
  selector: 'app-prompt-123',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly result = signal<number[]>([]);
  run() {
    const output: number[] = [];
    from([1, 2, 3, 4, 5])
      .pipe(
        filter((n) => n % 2 === 1),
        map((n) => n * 10),
      )
      .subscribe({ next: (n) => output.push(n), complete: () => this.result.set(output) });
  }
}
