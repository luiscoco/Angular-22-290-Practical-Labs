import { Component, resource, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-063',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly id = signal('signals');
  readonly cancelled = signal(0);
  readonly course = resource({
    params: () => this.id(),
    loader: async ({ params: id, abortSignal }) => {
      abortSignal.addEventListener('abort', () => this.cancelled.update((n) => n + 1), {
        once: true,
      });
      const response = await fetch('/api/courses/' + id + '?delay=1500', { signal: abortSignal });
      if (!response.ok) throw new Error('Course failed');
      return response.json() as Promise<{ title: string }>;
    },
  });
}
