import { Component, Injectable, inject, signal } from '@angular/core';

@Injectable()
class ScopedCount {
  readonly value = signal(0);
}
@Component({
  selector: 'scoped-counter',
  providers: [ScopedCount],
  template:
    '<section><button (click)="count.value.update(increment)">Local count: {{count.value()}}</button></section>',
})
class ScopedCounter {
  readonly count = inject(ScopedCount);
  readonly increment = (n: number) => n + 1;
}

@Component({
  selector: 'app-prompt-075',
  standalone: true,
  imports: [ScopedCounter],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
