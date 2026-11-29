# Prompt 129: Lifecycle-safe subscriptions

Integrate RxJS with Signals and takeUntilDestroyed().

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-129**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Ticks stop after observer destruction and resume only for a newly mounted child.

![Application output](../../../../docs/screenshots/prompt-129.png)

## Concepts explained through this application

- **toSignal**: Own an interop subscription.
- **takeUntilDestroyed**: End manual streams with the owner.
- **Context**: Capture the intended component lifetime.

takeUntilDestroyed associates the subscription with the child injection context. A parent-owned log proves that work stops after destruction, not just that its view disappears.

### Working TypeScript

This is the example component source.

```typescript
import { Component, Injectable, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval, timer } from 'rxjs';

@Injectable()
class TickLog {
  readonly ticks = signal(0);
}
@Component({ selector: 'rx-timer', template: '<p>Interval observer is active.</p>' })
class RxTimer {
  constructor() {
    const log = inject(TickLog);
    interval(300)
      .pipe(takeUntilDestroyed())
      .subscribe(() => log.ticks.update((n) => n + 1));
  }
}

@Component({
  selector: 'app-prompt-129',
  standalone: true,
  imports: [RxTimer],
  providers: [TickLog],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly visible = signal(true);
  readonly log = inject(TickLog);
}
```

### Working template

```html
<h2>Subscription lifetime</h2>
<button (click)="visible.set(!visible())">Mount / destroy observer</button
>@if(visible()){<rx-timer />}
<p>Observed ticks: {{log.ticks()}}</p>
```

## Try it step by step

1. Observe ticks with the child mounted.
2. Destroy it and verify ticks stop.
3. Remount and verify a new subscription starts.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Adding independent subscriptions without lifecycle cleanup.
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
