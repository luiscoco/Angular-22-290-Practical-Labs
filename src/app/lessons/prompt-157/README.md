# Prompt 157: Undo and redo

Build a bounded history mechanism for state transitions.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-157**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

History actions restore text predictably and retain at most 20 past entries.

![Application output](../../../../docs/screenshots/prompt-157.png)

## Concepts explained through this application

- **Past**: Prior snapshots.
- **Future**: Redo candidates.
- **Bound**: Limit memory use.

Past, current and future form one state transition model. Each edit creates a new history snapshot, bounds memory and invalidates the abandoned redo branch.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-157',
  standalone: true,
  imports: [FormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly history = signal({ past: [] as string[], current: '', future: [] as string[] });
  edit(value: string) {
    this.history.update((h) => ({
      past: [...h.past, h.current].slice(-20),
      current: value,
      future: [],
    }));
  }
  undo() {
    this.history.update((h) =>
      h.past.length
        ? {
            past: h.past.slice(0, -1),
            current: h.past[h.past.length - 1],
            future: [h.current, ...h.future],
          }
        : h,
    );
  }
  redo() {
    this.history.update((h) =>
      h.future.length
        ? {
            past: [...h.past, h.current].slice(-20),
            current: h.future[0],
            future: h.future.slice(1),
          }
        : h,
    );
  }
}
```

### Working template

```html
<h2>Bounded undo and redo</h2>
<input aria-label="Draft" [ngModel]="history().current" (ngModelChange)="edit($event)" /><button
  [disabled]="!history().past.length"
  (click)="undo()"
>
  Undo</button
><button [disabled]="!history().future.length" (click)="redo()">Redo</button>
<pre>{{history() | json}}</pre>
```

## Try it step by step

1. Edit a few characters.
2. Undo and redo.
3. Undo, make a new edit and inspect the cleared redo branch.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Keeping redo entries after a new edit branches history.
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
