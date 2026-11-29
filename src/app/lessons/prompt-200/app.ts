import { Component, Injectable, afterNextRender, inject, signal } from '@angular/core';

import { onCLS, onINP, onLCP } from 'web-vitals';
@Injectable({ providedIn: 'root' })
class Vitals {
  readonly lcp = signal<number | null>(null);
  readonly inp = signal<number | null>(null);
  readonly cls = signal<number | null>(null);
  constructor() {
    afterNextRender(() => {
      onLCP((metric) => this.lcp.set(metric.value), { reportAllChanges: true });
      onINP((metric) => this.inp.set(metric.value), { reportAllChanges: true });
      onCLS((metric) => this.cls.set(metric.value), { reportAllChanges: true });
    });
  }
}

@Component({
  selector: 'app-prompt-200',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly metrics = inject(Vitals);
  readonly clicks = signal(0);
  readonly banner = signal(false);
  slowInteraction() {
    const end = performance.now() + 100;
    while (performance.now() < end) {
      /* Deliberately bounded main-thread work for the INP exercise. */
    }
    this.clicks.update((n) => n + 1);
  }
  lateShift() {
    setTimeout(() => this.banner.set(true), 700);
  }
}
