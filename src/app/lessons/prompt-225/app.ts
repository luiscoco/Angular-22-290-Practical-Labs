import { Component, computed, inject, signal } from '@angular/core';

import { SwUpdate } from '@angular/service-worker';

@Component({
  selector: 'app-prompt-225',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly updates = inject(SwUpdate);
  readonly enabled = computed(() => this.updates.isEnabled);
  readonly status = signal('Run the production PWA server to register its worker');
  async check() {
    try {
      this.status.set(
        (await this.updates.checkForUpdate())
          ? 'Update available; reload when ready'
          : 'No update available',
      );
    } catch {
      this.status.set('Service worker unavailable in this development session');
    }
  }
}
