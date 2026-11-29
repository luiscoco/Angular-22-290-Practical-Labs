# Prompt 123: Stream transformations

Use map, filter, tap, and distinctUntilChanged.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-123**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The result is [10,30,50].

![Application output](../../../../docs/screenshots/prompt-123.png)

## Concepts explained through this application

- **filter**: Select emissions.
- **map**: Transform each emission.
- **tap / distinct**: Inspect and suppress adjacent duplicates.

Operators transform the notification stream. filter selects values, while map changes each selected value without changing the original source array.

### Working TypeScript

This is the example component source.

```typescript
import { Component, output, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { filter, from, map } from 'rxjs';

@Component({
  selector: 'app-prompt-123',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly result = signal<number[]>([]);
  run() {
    const output: number[] = [];
    from([1, 2, 3, 4, 5])
      .pipe(
        filter((n) => n % 2 === 1),
        map((n) => n * 10),
      )
      .subscribe({ next: (n) => output.push(n), complete: () => this.result.set(output) });
  }
}
```

### Working template

```html
<h2>Observable transformation pipeline</h2>
<button (click)="run()">Filter odd values and multiply</button>
<pre>{{result() | json}}</pre>
```

## Try it step by step

1. Run the pipeline.
2. Trace filter before map.
3. Swap or alter the operators and predict the result before running.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using tap as if it transformed stream values.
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
