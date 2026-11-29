import { Component, PendingTasks, inject, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-290',
  imports: [],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly pending = inject(PendingTasks);
  readonly status = signal('Ready');
  load() {
    this.status.set('Loading');
    this.pending.run(async () => {
      await new Promise((resolve) => setTimeout(resolve, 200));
      this.status.set('Async lesson complete');
    });
  }
}
