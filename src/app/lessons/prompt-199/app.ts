import { Component, DestroyRef, inject, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-199',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly result = signal('Not started');
  readonly busy = signal(false);
  readonly clicks = signal(0);
  readonly increment = (n: number) => n + 1;
  private worker?: Worker;
  run() {
    if (typeof Worker === 'undefined') {
      this.result.set('Worker unavailable');
      return;
    }
    this.worker?.terminate();
    const worker = new Worker(new URL('./calculate.worker', import.meta.url), { type: 'module' });
    this.worker = worker;
    this.busy.set(true);
    worker.onmessage = ({ data }: { data: { value: number } }) => {
      this.result.set('Calculated ' + data.value.toFixed(2));
      this.busy.set(false);
      worker.terminate();
    };
    worker.onerror = () => {
      this.result.set('Worker failed');
      this.busy.set(false);
      worker.terminate();
    };
    worker.postMessage({ iterations: 100000000 });
  }
  constructor() {
    inject(DestroyRef).onDestroy(() => this.worker?.terminate());
  }
}
