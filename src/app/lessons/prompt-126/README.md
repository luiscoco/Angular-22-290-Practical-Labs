# Prompt 126: Stream combination

Demonstrate combineLatest, forkJoin, and withLatestFrom.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-126**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The sum changes continuously, while the batch appears once both tasks finish.

![Application output](../../../../docs/screenshots/prompt-126.png)

## Concepts explained through this application

- **combineLatest**: Use latest values from all inputs.
- **forkJoin**: Wait for finite inputs to complete.
- **withLatestFrom**: Let one source trigger combinations.

combineLatest reacts whenever either initialized source changes. forkJoin waits for all finite sources to complete, then emits their last values together.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { BehaviorSubject, combineLatest, delay, forkJoin, map, of } from 'rxjs';

@Component({
  selector: 'app-prompt-126',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly first = new BehaviorSubject(1);
  readonly second = new BehaviorSubject(2);
  readonly combined = toSignal(
    combineLatest([this.first, this.second]).pipe(map(([a, b]) => a + b)),
    { initialValue: 0 },
  );
  readonly batch = signal<unknown>(null);
  run() {
    forkJoin({ profile: of('Ada').pipe(delay(250)), stock: of(12).pipe(delay(400)) }).subscribe(
      (value) => this.batch.set(value),
    );
  }
}
```

### Working template

```html
<h2>Continuous combination versus finite batch</h2>
<button (click)="first.next(first.value+1)">First source: {{first.value}}</button
><button (click)="second.next(second.value+1)">Second source: {{second.value}}</button>
<p>combineLatest sum: {{combined()}}</p>
<button (click)="run()">Run forkJoin batch</button>
<pre>{{batch() | json}}</pre>
```

## Try it step by step

1. Update either continuous source.
2. Run the finite batch.
3. Compare emission timing and completion requirements.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Waiting on forkJoin while an input never completes.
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
