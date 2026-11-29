import { Component, Injectable, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';

@Injectable()
class TickLog {
  readonly ticks = signal(0);
}
@Component({ selector: 'rx-timer', template: '<p>Interval observer is active.</p>' })
class RxTimer {
  constructor() {
    const log = inject(TickLog);
    interval(300)
      .pipe(takeUntilDestroyed())
      .subscribe(() => log.ticks.update((n) => n + 1));
  }
}

@Component({
  selector: 'app-prompt-129',
  standalone: true,
  imports: [RxTimer],
  providers: [TickLog],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly visible = signal(true);
  readonly log = inject(TickLog);
}
