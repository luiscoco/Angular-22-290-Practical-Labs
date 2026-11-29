# Prompt 160: State architecture

Compare plain Signals, service-based stores, NgRx SignalStore, and classic NgRx Store.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-160**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Each approach updates independently and reveals its intended provider lifetime.

![Application output](../../../../docs/screenshots/prompt-160.png)

## Concepts explained through this application

- **Local signals**: Small component state.
- **Service store**: Shared feature ownership.
- **NgRx**: Add structured state tooling.

The same small interaction is implemented with four real state mechanisms. The comparison exposes scope and API differences; architecture should follow ownership, coordination and tooling needs rather than a default preference for the largest store.

### Working TypeScript

This is the example component source.

```typescript
import { Component, Injectable, inject, signal } from '@angular/core';
import { from } from 'rxjs';

import { Store } from '@ngrx/store';
import { signalStore, withState, withMethods, patchState } from '@ngrx/signals';
import { incrementArchitecture } from '../../classic-state';
@Injectable()
class FeatureCounter {
  readonly count = signal(0);
  increment() {
    this.count.update((n) => n + 1);
  }
}
const ArchitectureSignals = signalStore(
  withState({ count: 0 }),
  withMethods((store) => ({
    increment: () => patchState(store, (state) => ({ count: state.count + 1 })),
  })),
);

@Component({
  selector: 'app-prompt-160',
  standalone: true,
  imports: [],
  providers: [FeatureCounter, ArchitectureSignals],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly local = signal(0);
  readonly service = inject(FeatureCounter);
  readonly signals = inject(ArchitectureSignals);
  readonly redux = inject(Store);
  readonly classic = this.redux.selectSignal(
    (state: { architecture: number }) => state.architecture,
  );
  readonly increment = (n: number) => n + 1;
  incrementClassic() {
    this.redux.dispatch(incrementArchitecture());
  }
}
```

### Working template

```html
<h2>Compare state ownership approaches</h2>
<section>
  <button (click)="local.update(increment)">Local Signal: {{local()}}</button
  ><button (click)="service.increment()">Scoped service: {{service.count()}}</button
  ><button (click)="signals.increment()">NgRx SignalStore: {{signals.count()}}</button
  ><button (click)="incrementClassic()">Classic NgRx Store: {{classic()}}</button>
</section>
```

## Try it step by step

1. Increment each independent state owner.
2. Navigate away and return.
3. Compare scoped instance reset with the application Store’s retained state.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Choosing an application-wide store for state owned by one short-lived component.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/signals
- https://ngrx.io/guide/signals
