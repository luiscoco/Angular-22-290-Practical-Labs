import { Component, resource, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-062',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly id = signal<string | undefined>(undefined);
  readonly course = resource({
    params: () => this.id(),
    loader: async ({ params: id, abortSignal }) => {
      const response = await fetch('/api/courses/' + encodeURIComponent(id), {
        signal: abortSignal,
      });
      if (!response.ok) throw new Error('Course failed');
      return response.json() as Promise<{ title: string }>;
    },
  });
}
