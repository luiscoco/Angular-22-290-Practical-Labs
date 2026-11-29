import { Component, resource, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-064',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly fail = signal(false);
  readonly value = resource({
    params: () => this.fail(),
    loader: async ({ params: fail }) => {
      await new Promise((resolve) => setTimeout(resolve, 350));
      if (fail) throw new Error('Controlled failure');
      return 'Ready';
    },
  });
}
