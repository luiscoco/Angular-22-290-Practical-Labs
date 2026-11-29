import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-016',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly result = signal('Ready');
  readonly busy = signal(false);
  async run() {
    this.busy.set(true);
    this.result.set('Waiting');
    try {
      const text = await new Promise<string>((resolve) =>
        setTimeout(() => resolve('Finished'), 400),
      );
      this.result.set(text);
    } finally {
      this.busy.set(false);
    }
  }
}
