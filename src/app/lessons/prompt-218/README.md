# Prompt 218: RxJS testing

Write deterministic tests for asynchronous streams with TestScheduler.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-218**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Values double in the interactive example and the stream test verifies values and timing.

![Application output](../../../../docs/screenshots/prompt-218.png)

## Concepts explained through this application

- **Virtual time**: Avoid wall-clock waits.
- **Marbles**: Describe events.
- **Subscription**: Assert stream behavior.

TestScheduler virtualizes RxJS time so emission order and completion are deterministic. The small operator is exported and tested directly; browser formatting is a separate concern.

### Working TypeScript

This is the example component source.

```typescript
import { Component, computed, input, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { filter, map } from 'rxjs';

@Component({
  selector: 'app-prompt-218',
  standalone: true,
  imports: [FormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly input = signal('2,4,6');
  readonly doubled = computed(() =>
    this.input()
      .split(',')
      .map(Number)
      .filter(Number.isFinite)
      .map((n) => n * 2),
  );
}
```

### Working template

```html
<h2>Deterministic stream transformation</h2>
<label>Values<input [ngModel]="input()" (ngModelChange)="input.set($event)" /></label>
<pre>{{doubled() | json}}</pre>
<p>Read the TestScheduler marble test for the same doubling contract over time.</p>
```

## Try it step by step

1. Change the displayed numeric values.
2. Read the cold observable and expected marble timeline.
3. Run the test without real timers or sleeps.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using real timers for a stream that can be tested with virtual time.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Supporting file: stream.ts](stream.ts)
- [Supporting file: stream.spec.ts](stream.spec.ts)

### stream.ts

```typescript
import { map, OperatorFunction } from 'rxjs';
export const doubleValues: OperatorFunction<number, number> = map((value) => value * 2);
```

### stream.spec.ts

```typescript
import { TestScheduler } from 'rxjs/testing';
import { it, expect } from 'vitest';
import { doubleValues } from './stream';
it('preserves timing while doubling each emission', () => {
  new TestScheduler((actual, expected) => expect(actual).toEqual(expected)).run(
    ({ cold, expectObservable }) => {
      expectObservable(cold('-a--b-|', { a: 2, b: 4 }).pipe(doubleValues)).toBe('-a--b-|', {
        a: 4,
        b: 8,
      });
    },
  );
});
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://rxjs.dev/guide/testing/marble-testing
