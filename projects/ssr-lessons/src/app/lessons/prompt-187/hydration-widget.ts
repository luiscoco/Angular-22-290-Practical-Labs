import { Component, signal } from '@angular/core';
@Component({
  selector: 'hydration-widget-187',
  template:
    '<section><h3>Server-visible widget</h3><button id="replay-button" (click)="count.update(increment)">Widget clicks: {{count()}}</button></section>',
})
export class HydrationWidget {
  readonly count = signal(0);
  readonly increment = (n: number) => n + 1;
}
