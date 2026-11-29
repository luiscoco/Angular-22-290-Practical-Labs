# Prompt 125: Concurrency operators

Compare switchMap, mergeMap, concatMap, and exhaustMap.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-125**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Rapid clicks produce operator-specific completion sequences.

![Application output](../../../../docs/screenshots/prompt-125.png)

## Concepts explained through this application

- **switchMap**: Keep the newest inner stream.
- **merge / concat**: Run concurrently or in order.
- **exhaustMap**: Ignore new work while busy.

switchMap replaces, mergeMap overlaps, concatMap queues and exhaustMap ignores new work while busy. A cleanup-bound subscription makes each selected policy independent.

### Working TypeScript

This is the example component source.

```typescript
import { Component, effect, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, concatMap, exhaustMap, map, mergeMap, switchMap, timer } from 'rxjs';

@Component({
  selector: 'app-prompt-125',
  standalone: true,
  imports: [FormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly mode = signal('switchMap');
  readonly clicks = new Subject<number>();
  readonly sent = signal(0);
  readonly completed = signal<number[]>([]);
  constructor() {
    effect((cleanup) => {
      const mode = this.mode();
      this.completed.set([]);
      const job = (id: number) => timer(700).pipe(map(() => id));
      const stream =
        mode === 'mergeMap'
          ? this.clicks.pipe(mergeMap(job))
          : mode === 'concatMap'
            ? this.clicks.pipe(concatMap(job))
            : mode === 'exhaustMap'
              ? this.clicks.pipe(exhaustMap(job))
              : this.clicks.pipe(switchMap(job));
      const sub = stream.subscribe((id) => this.completed.update((xs) => [...xs, id]));
      cleanup(() => sub.unsubscribe());
    });
  }
  send() {
    this.sent.update((n) => n + 1);
    this.clicks.next(this.sent());
  }
}
```

### Working template

```html
<h2>Choose a concurrency policy</h2>
<select [ngModel]="mode()" (ngModelChange)="mode.set($event)">
  <option>switchMap</option>
  <option>mergeMap</option>
  <option>concatMap</option>
  <option>exhaustMap</option></select
><button (click)="send()">Start 700ms job</button>
<p>Sent: {{sent()}}</p>
<p>Completed: {{completed() | json}}</p>
```

## Try it step by step

1. Click rapidly with each operator selected.
2. Wait for completions and compare IDs.
3. Change policy and observe cleanup of the previous pipeline.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Choosing an operator without specifying cancellation or ordering needs.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://rxjs.dev/guide/operators
- https://angular.dev/ecosystem/rxjs-interop
