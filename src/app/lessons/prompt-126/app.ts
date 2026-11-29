import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { BehaviorSubject, combineLatest, delay, forkJoin, map, of } from 'rxjs';

@Component({
  selector: 'app-prompt-126',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly first = new BehaviorSubject(1);
  readonly second = new BehaviorSubject(2);
  readonly combined = toSignal(
    combineLatest([this.first, this.second]).pipe(map(([a, b]) => a + b)),
    { initialValue: 0 },
  );
  readonly batch = signal<unknown>(null);
  run() {
    forkJoin({ profile: of('Ada').pipe(delay(250)), stock: of(12).pipe(delay(400)) }).subscribe(
      (value) => this.batch.set(value),
    );
  }
}
