# Prompt 153: State transitions

Implement predictable actions for loading, success, and failure.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-153**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

State moves through deliberate loading/success/error variants and stale completions are ignored.

![Application output](../../../../docs/screenshots/prompt-153.png)

## Concepts explained through this application

- **Discriminated union**: Model valid states.
- **Transition**: Apply one action.
- **Error state**: Preserve feedback.

A discriminated union prevents contradictory flags. A version number rejects an obsolete asynchronous completion instead of allowing stale work to overwrite the latest state.

### Working TypeScript

This is the example component source.

```typescript
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';

type LoadState =
  | { kind: 'idle' | 'loading' }
  | { kind: 'success'; items: string[] }
  | { kind: 'error'; message: string };

@Component({
  selector: 'app-prompt-153',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly state = signal<LoadState>({ kind: 'idle' });
  private sequence = 0;
  load(fail = false) {
    const version = ++this.sequence;
    this.state.set({ kind: 'loading' });
    setTimeout(() => {
      if (version !== this.sequence) return;
      this.state.set(
        fail
          ? { kind: 'error', message: 'Controlled failure' }
          : { kind: 'success', items: ['Signals', 'Forms'] },
      );
    }, 350);
  }
  constructor() {
    inject(DestroyRef).onDestroy(() => this.sequence++);
  }
}
```

### Working template

```html
<h2>Predictable load transitions</h2>
<button (click)="load()">Load success</button><button (click)="load(true)">Load failure</button>@let
current=state();@switch(current.kind){@case('idle'){
<p>Idle</p>
}@case('loading'){
<p role="status">Loading...</p>
}@case('success'){
<pre>{{current.items | json}}</pre>
}@case('error'){
<p role="alert">{{current.message}}</p>
}}
```

## Try it step by step

1. Run success and failure transitions.
2. Click a second action before the first finishes.
3. Observe that the newer action wins.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Letting a stale response overwrite a newer request state.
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
