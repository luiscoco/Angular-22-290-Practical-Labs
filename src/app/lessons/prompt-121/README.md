# Prompt 121: Observable basics

Build an asynchronous data stream with RxJS Observables.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-121**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The log shows next: 1, next: 2, next: 3 and complete in order.

![Application output](../../../../docs/screenshots/prompt-121.png)

## Concepts explained through this application

- **Observable**: Describe asynchronous values.
- **Subscribe**: Start a consumer.
- **Completion**: End a finite stream.

An Observable describes values delivered to a subscriber. This finite source emits three values synchronously and completes; subscription is the point at which that delivery begins.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { of } from 'rxjs';

@Component({
  selector: 'app-prompt-121',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly events = signal<string[]>([]);
  run() {
    this.events.set([]);
    of(1, 2, 3).subscribe({
      next: (value) => this.events.update((xs) => [...xs, 'next: ' + value]),
      complete: () => this.events.update((xs) => [...xs, 'complete']),
    });
  }
}
```

### Working template

```html
<h2>Observable notifications</h2>
<button (click)="run()">Subscribe to finite values</button>
<pre>{{events() | json}}</pre>
```

## Try it step by step

1. Subscribe.
2. Inspect next notifications followed by completion.
3. Run again to create a fresh subscription.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Confusing an Observable description with an already running subscription.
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
