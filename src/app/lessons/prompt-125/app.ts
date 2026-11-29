import { JsonPipe } from '@angular/common';
import { Component, effect, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Subject, concatMap, exhaustMap, map, mergeMap, switchMap, timer } from 'rxjs';

@Component({
  selector: 'app-prompt-125',
  standalone: true,
  imports: [FormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly mode = signal('switchMap');
  readonly clicks = new Subject<number>();
  readonly sent = signal(0);
  readonly completed = signal<number[]>([]);
  constructor() {
    effect((cleanup) => {
      const mode = this.mode();
      this.completed.set([]);
      const job = (id: number) => timer(700).pipe(map(() => id));
      const stream =
        mode === 'mergeMap'
          ? this.clicks.pipe(mergeMap(job))
          : mode === 'concatMap'
            ? this.clicks.pipe(concatMap(job))
            : mode === 'exhaustMap'
              ? this.clicks.pipe(exhaustMap(job))
              : this.clicks.pipe(switchMap(job));
      const sub = stream.subscribe((id) => this.completed.update((xs) => [...xs, id]));
      cleanup(() => sub.unsubscribe());
    });
  }
  send() {
    this.sent.update((n) => n + 1);
    this.clicks.next(this.sent());
  }
}
