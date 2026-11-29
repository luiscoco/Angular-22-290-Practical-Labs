# Prompt 016: Async programming

Demonstrate promises, async/await, errors, and cancellation with practical examples.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-016**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Waiting appears before Finished while the browser remains responsive.

![Application output](../../../../docs/screenshots/prompt-016.png)

## Concepts explained through this application

- **Promise**: A future result or rejection.
- **async / await**: Write sequential-looking async code.
- **AbortSignal**: Ask a compatible API to cancel work.

await pauses this async method rather than blocking the browser. Signals make the pending/result states visible. The disabled button prevents overlapping tasks in this focused example.

### Working TypeScript

This is the example component source.

```typescript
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
```

### Working template

```html
<h2>Promise and async/await</h2>
<button [disabled]="busy()" (click)="run()">Run asynchronous task</button>
<p role="status">{{ result() }}</p>
```

## Try it step by step

1. Start the task and observe Waiting.
2. Wait for Finished.
3. Discuss where catch would report a rejected Promise and why finally restores busy state.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming fetch rejects automatically for HTTP 404.
- Leaving a Promise rejection unhandled.
- Reusing an AbortController after it has been aborted.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
- https://angular.dev/api/core/DestroyRef
