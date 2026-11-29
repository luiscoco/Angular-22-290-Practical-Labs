import { Component, DestroyRef, Injectable, inject, signal } from '@angular/core';

@Injectable()
class Clock {
  readonly ticks = signal(0);
}
@Component({ selector: 'owned-timer', template: '<p>The timer is mounted.</p>' })
class OwnedTimer {
  readonly clock = inject(Clock);
  constructor() {
    const timer = setInterval(() => this.clock.ticks.update((n) => n + 1), 500);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }
}

@Component({
  selector: 'app-prompt-040',
  standalone: true,
  imports: [OwnedTimer],
  providers: [Clock],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly mounted = signal(true);
  readonly clock = inject(Clock);
}
