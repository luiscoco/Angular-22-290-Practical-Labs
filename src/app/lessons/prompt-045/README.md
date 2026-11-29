# Prompt 045: Loops

Render products using @for, stable track expressions, and @empty.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-045**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Reversing the order preserves each row’s identity and local input state.

![Application output](../../../../docs/screenshots/prompt-045.png)

## Concepts explained through this application

- **@for**: Repeat content for an iterable.
- **track**: Identify items with a stable unique key.
- **@empty**: Render when the collection has no items.

track item.id associates each repeated view with the entity rather than its array position. This preserves useful DOM state while reordering an immutable array.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-045',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly items = signal([
    { id: 1, name: 'Ada' },
    { id: 2, name: 'Grace' },
  ]);
  reverse() {
    this.items.update((xs) => [...xs].reverse());
  }
}
```

### Working template

```html
<h2>Identity-preserving list</h2>
<button (click)="reverse()">Reverse order</button>@for(item of items();track item.id){
<section>
  <label>{{item.id}} <input [value]="item.name" /></label>
</section>
}@empty{
<p>No students.</p>
}
```

## Try it step by step

1. Type a different temporary value into one row input.
2. Reverse the list.
3. Observe the input DOM value travels with the stable item ID.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using duplicate or unstable tracking keys.
- Using an index key for a reordered dynamic collection.
- Mutating a signal-held array without notifying the signal.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/templates/control-flow
