import { Component, resource } from '@angular/core';

@Component({
  selector: 'app-prompt-061',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly course = resource({
    loader: async () => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return { title: 'Signals foundations' };
    },
  });
}
