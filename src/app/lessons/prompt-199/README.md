# Prompt 199: Web Workers

Move a CPU-intensive calculation into a Web Worker without blocking the UI.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-199**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

A real worker returns its computed result while the main UI remains responsive.

![Application output](../../../../docs/screenshots/prompt-199.png)

## Concepts explained through this application

- **Worker**: Move CPU work.
- **Message**: Send serializable data.
- **Cleanup**: Terminate unused threads.

The worker receives serializable input and calculates away from the UI thread. It cannot access the component or DOM directly; the parent owns rendering and termination.

### Working TypeScript

This is the example component source.

```typescript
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
```

### Working template

```html
<h2>Off-thread calculation</h2>
<button [disabled]="busy()" (click)="run()">Run worker calculation</button
><button (click)="clicks.update(increment)">Responsive UI clicks: {{clicks()}}</button>
<p role="status">{{result()}}</p>
```

## Try it step by step

1. Start the calculation.
2. Use the other button while work is active.
3. Inspect worker messages and cleanup on component destruction.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Accessing document or component state inside the worker.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Supporting file: calculate.worker.ts](calculate.worker.ts)

### calculate.worker.ts

```typescript
/// <reference lib="webworker" />
addEventListener('message', ({ data }: MessageEvent<{ iterations: number }>) => {
  let value = 0;
  for (let i = 0; i < data.iterations; i++) value += Math.sqrt(i);
  postMessage({ value });
});
export {};
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/ecosystem/web-workers
