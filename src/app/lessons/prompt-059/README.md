# Prompt 059: Signal interoperability

Convert Signals to Observables using toObservable().

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-059**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Immediate text follows each edit while the normalized Observable result waits for a pause.

![Application output](../../../../docs/screenshots/prompt-059.png)

## Concepts explained through this application

- **toObservable()**: Convert a signal to a stream.
- **Stabilization**: Synchronous writes may be coalesced.
- **Interop**: Use RxJS operators downstream.

toObservable exposes Signal changes to RxJS operators. debounceTime coordinates timing; AsyncPipe subscribes for the view and cleans up when the view is destroyed.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { toObservable } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, map } from 'rxjs';

@Component({
  selector: 'app-prompt-059',
  standalone: true,
  imports: [FormsModule, AsyncPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly query = signal('');
  readonly changes = toObservable(this.query).pipe(
    debounceTime(250),
    distinctUntilChanged(),
    map((q) => q.trim().toUpperCase()),
  );
}
```

### Working template

```html
<h2>Signal to Observable</h2>
<input aria-label="Query" [ngModel]="query()" (ngModelChange)="query.set($event)" />
<p>Immediate Signal: {{query()}}</p>
<p>Debounced Observable: {{changes | async}}</p>
```

## Try it step by step

1. Type rapidly.
2. Compare immediate and debounced text.
3. Inspect the RxJS pipeline and AsyncPipe cleanup.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming conversion emits every intermediate write.
- Creating the conversion outside a valid injection context.
- Leaving independent long-lived subscriptions unmanaged.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/ecosystem/rxjs-interop
