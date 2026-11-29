import { Component, resource, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-065',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly requests = signal(0);
  readonly result = resource({
    loader: async () => {
      this.requests.update((n) => n + 1);
      await new Promise((resolve) => setTimeout(resolve, 300));
      return 'Response ' + this.requests();
    },
  });
}
