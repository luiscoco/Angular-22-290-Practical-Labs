import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-235',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly stale = 0;
  readonly corrected = signal(0);
  readonly result = signal('Ready');
  run() {
    setTimeout(() => {
      this.corrected.update((n) => n + 1);
      this.result.set('Timer notified the zoneless view through Signals');
    }, 250);
  }
}
