# Prompt 290: Pending tasks and zoneless testing

Track asynchronous work with PendingTasks so zoneless fixtures can await application stability.

## Run

From the workspace root, run `npm ci` then `npm start`. Open http://localhost:4200/prompt-290.

## Expected behavior

The tracked task completes and Angular renders the Signal; the unit fixture can await stability.

![Application output](../../../../docs/screenshots/prompt-290.png)

## Concepts explained

- PendingTasks
- Signal rendering
- whenStable

## Try it step by step

1. Start tracked work.
2. Observe the asynchronous Signal update.
3. Run the supplied unit test and inspect how whenStable waits for the PendingTasks operation.

## How the code works

PendingTasks.run keeps application stability pending until the supplied asynchronous function settles. The function updates a Signal, which notifies zoneless rendering. The included unit test calls load and awaits fixture.whenStable before reading the rendered result. PendingTasks tracks lifetime; it does not replace application error handling.

## Working TypeScript

```typescript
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
```

## Working template

```html
<h2>Zoneless asynchronous stability</h2>
<button (click)="load()">Start tracked work</button>
<p role="status">{{ status() }}</p>
<p>
  The included unit test waits for fixture.whenStable() rather than manually forcing rendering after
  every state write.
</p>
```

## Verify and experiment

Run `npm run build:all` for production compilation. Run `npm test -- --watch=false` for unit tests and `npm run test:e2e -- tests/extension-271-290.spec.ts` for the extension workflows. The application starts the ordinary development server; Playwright starts any additional configured servers.

Change one behavior, predict the result, and repeat the observation steps. Examples explicitly labeled local demonstrate framework behavior without pretending to call a production service.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Primary reference

https://angular.dev/api/core/PendingTasks

## Supporting implementation: app.spec.ts

[Open source](app.spec.ts)

```typescript
import { TestBed } from '@angular/core/testing';
import { Example } from './app';

describe('Tracked zoneless asynchronous work', () => {
  it('waits for the pending task and renders the completed Signal without forced detection', async () => {
    const fixture = TestBed.createComponent(Example);
    await fixture.whenStable();
    fixture.componentInstance.load();
    expect(fixture.componentInstance.status()).toBe('Loading');
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('[role="status"]').textContent).toBe(
      'Async lesson complete',
    );
  });
});
```
