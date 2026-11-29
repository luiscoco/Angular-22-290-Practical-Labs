import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-prompt-259',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly reduced = signal(false);
  readonly supported = typeof document !== 'undefined' && 'startViewTransition' in document;
  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      const media = matchMedia('(prefers-reduced-motion: reduce)');
      this.reduced.set(media.matches);
      const listener = () => this.reduced.set(media.matches);
      media.addEventListener('change', listener);
      destroy.onDestroy(() => media.removeEventListener('change', listener));
    });
  }
}
