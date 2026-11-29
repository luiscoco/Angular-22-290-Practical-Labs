# Prompt 155: Entity collections

Implement add, update, delete, and lookup operations for product entities.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-155**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Add, rename and remove preserve the identity of unaffected products.

![Application output](../../../../docs/screenshots/prompt-155.png)

## Concepts explained through this application

- **Entity key**: Stable product ID.
- **Immutable map**: Replace updated state.
- **Lookup**: Access one entity.

Stable IDs provide direct lookup and mutation targets. Each action replaces the dictionary or affected entity rather than mutating the existing Signal value.

### Working TypeScript

This is the example component source.

```typescript
import { Component, computed, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';

interface Product {
  id: string;
  name: string;
}

@Component({
  selector: 'app-prompt-155',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly entities = signal<Record<string, Product>>({});
  readonly products = computed(() => Object.values(this.entities()));
  private nextId = 0;
  add() {
    const id = String(++this.nextId);
    this.entities.update((all) => ({ ...all, [id]: { id, name: 'Product ' + id } }));
  }
  rename(id: string) {
    this.entities.update((all) => ({ ...all, [id]: { ...all[id], name: 'Renamed ' + id } }));
  }
  remove(id: string) {
    this.entities.update((all) => {
      const copy = { ...all };
      delete copy[id];
      return copy;
    });
  }
}
```

### Working template

```html
<h2>Normalized entity collection</h2>
<button (click)="add()">Add entity</button>@for(item of products();track item.id){
<section>
  {{item.id}}: {{item.name}} <button (click)="rename(item.id)">Rename</button
  ><button (click)="remove(item.id)">Remove</button>
</section>
}
<pre>{{entities() | json}}</pre>
```

## Try it step by step

1. Add multiple entities.
2. Rename one by ID.
3. Remove another and inspect the dictionary.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using array positions as permanent product identifiers.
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
