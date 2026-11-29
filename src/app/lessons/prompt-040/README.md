# Prompt 040: Resource cleanup

Use DestroyRef and takeUntilDestroyed() to prevent leaks.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-040**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Ticks stop after child destruction and resume only after a new child is mounted.

![Application output](../../../../docs/screenshots/prompt-040.png)

## Concepts explained through this application

- **DestroyRef**: Represent the current owner lifetime.
- **takeUntilDestroyed**: Complete a stream on destruction.
- **Explicit context**: Pass the captured DestroyRef in hooks.

DestroyRef ties the interval to the child’s injector lifetime. The parent-owned Clock lets students observe that destroyed work really stops instead of merely disappearing from view.

### Working TypeScript

This is the example component source.

```typescript
import { Component, DestroyRef, Injectable, inject, signal } from '@angular/core';
import { timer } from 'rxjs';

@Injectable()
class Clock {
  readonly ticks = signal(0);
}
@Component({ selector: 'owned-timer', template: '<p>The timer is mounted.</p>' })
class OwnedTimer {
  readonly clock = inject(Clock);
  constructor() {
    const timer = setInterval(() => this.clock.ticks.update((n) => n + 1), 500);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }
}

@Component({
  selector: 'app-prompt-040',
  standalone: true,
  imports: [OwnedTimer],
  providers: [Clock],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly mounted = signal(true);
  readonly clock = inject(Clock);
}
```

### Working template

```html
<h2>Lifetime-safe interval</h2>
<button (click)="mounted.set(!mounted())">Mount / destroy timer</button
>@if(mounted()){<owned-timer />}
<p>Total ticks: {{clock.ticks()}}</p>
```

## Try it step by step

1. Watch the total tick while the child is mounted.
2. Destroy the timer and wait; the count stops.
3. Remount and observe ticks resume from the shared total.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Subscribing to long-lived streams without cleanup.
- Calling takeUntilDestroyed() in a hook without a passed context.
- Using an app-wide lifetime when component cleanup is intended.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/ecosystem/rxjs-interop/take-until-destroyed
- https://angular.dev/api/core/DestroyRef
