import { Component, signal } from '@angular/core';

import { A11yModule } from '@angular/cdk/a11y';
import { OverlayModule } from '@angular/cdk/overlay';

@Component({
  selector: 'app-prompt-169',
  standalone: true,
  imports: [OverlayModule, A11yModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly open = signal(false);
  keydown(event: KeyboardEvent) {
    if (event.key === 'Escape') this.open.set(false);
  }
}
